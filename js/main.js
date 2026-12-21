// 腦圖、搜尋和溫習卡。直接用瀏覽器開 index.html 即可。
var referenceWidth = 1190;
var referenceHeight = 965;
var imageRatio = 3896 / 4800;
var branchIds = ['nature', 'welfare', 'history', 'practice', 'employment'];
var branchNames = ['定義', '福利', '歷史', '實務', '就業'];
var branchColors = ['#a44d39', '#3e775d', '#a36a32', '#356587', '#795381'];
var comparisons = ['nature', 'welfare', 'contrast', 'scope', 'roles', 'employers', 'profession', 'rights', 'outreach', 'registration', 'public'];
var timelines = ['history', 'early', 'plk', 'tungwah', 'shekperiod', 'fire', 'swd', 'chest', 'seventies', 'assistance', 'housingten', 'nine', 'hos', 'eighties', 'unit', 'board', 'handover', 'lsg'];
var disputedDates = ['fire', 'housingten', 'plk'];
var byId = {};
var currentCard = null;
var lastTrigger = null;
var mapScroll = 0;
var pageScroll = 0;
var zoom = 0;

function get(id) {
    return document.getElementById(id);
}

function element(tag, text, className) {
    var item = document.createElement(tag);
    if (text) item.textContent = text;
    if (className) item.className = className;
    return item;
}

function button(text) {
    var item = element('button', text);
    item.type = 'button';
    return item;
}

function childrenOf(id) {
    if (id === 'root') return branchIds.map(function (branch) { return byId[branch]; });
    return cards.filter(function (card) { return card.parent === id; });
}

function branchColor(card) {
    while (card.parent && card.parent !== 'root') card = byId[card.parent];
    return branchColors[branchIds.indexOf(card.id)] || '#a47d4d';
}

function cardButton(card, bilingual, text) {
    var item = button(text || (bilingual ? '' : card.title));
    item.dataset.card = card.id;
    if (bilingual) {
        item.className = 'index-item';
        item.appendChild(element('span', card.title, 'tone-' + card.tone));
        var english = element('small', card.english);
        english.lang = 'en';
        item.appendChild(english);
    }
    item.onclick = function () { openCard(card.id, item); };
    return item;
}

function makeMap() {
    cards.forEach(function (card) {
        var point = cardButton(card, false, '');
        point.textContent = '';
        point.className = 'map-point';
        point.title = card.title;
        point.setAttribute('aria-label', card.title + '，放大及開啟講解');
        point.style.left = card.box[0] * 100 / referenceWidth + '%';
        point.style.top = card.box[1] * 100 / referenceHeight + '%';
        point.style.width = card.box[2] * 100 / referenceWidth + '%';
        point.style.height = card.box[3] * 100 / referenceHeight + '%';
        get('map-image').appendChild(point);
    });
    branchIds.forEach(function (id, i) {
        var item = cardButton(byId[id], false, '0' + (i + 1) + ' ' + branchNames[i]);
        item.style.borderColor = branchColors[i];
        item.setAttribute('aria-label', '放大分支：' + byId[id].title);
        get('branch-shortcuts').appendChild(item);
    });
}

function setZoom(next) {
    var frame = get('map-window');
    var stage = get('map-image');
    var x = (frame.scrollLeft + frame.clientWidth / 2) / stage.offsetWidth;
    var y = (frame.scrollTop + frame.clientHeight / 2) / stage.offsetHeight;
    zoom = next;
    var sizes = [100, 175, 270, 420];
    stage.style.width = sizes[zoom] + '%';
    frame.classList.toggle('zoomed', zoom > 0);
    get('zoom-out').disabled = zoom === 0;
    get('zoom-in').disabled = zoom === sizes.length - 1;
    get('map-hint').textContent = zoom ? '上下左右滑動；撳一格就開啟嗰部分嘅講解。' : '撳一格睇放大講解；亦可用下方索引搜尋。';
    frame.scrollLeft = zoom ? x * stage.offsetWidth - frame.clientWidth / 2 : 0;
    frame.scrollTop = zoom ? y * stage.offsetHeight - frame.clientHeight / 2 : 0;
}

function makeIndex() {
    get('branch-index').appendChild(cardButton(byId.root, true));
    childrenOf('root').forEach(function (branch, i) {
        var group = element('details', '', 'branch');
        group.style.setProperty('--branch-color', branchColor(branch));
        var summary = element('summary', '0' + (i + 1) + ' ' + branch.title);
        var english = element('small', branch.english);
        english.lang = 'en';
        summary.appendChild(english);
        group.appendChild(summary);
        var content = element('div', '', 'branch-content');
        content.appendChild(cardButton(branch, true));
        childrenOf(branch.id).forEach(function (subtopic) {
            content.appendChild(cardButton(subtopic, true));
            var leaves = element('div', '', 'subtopic-results');
            childrenOf(subtopic.id).forEach(function (leaf) { leaves.appendChild(cardButton(leaf, true)); });
            content.appendChild(leaves);
        });
        group.appendChild(content);
        get('branch-index').appendChild(group);
    });
}

function search() {
    var query = get('query').value.trim().toLowerCase();
    get('clear-search').hidden = !query;
    get('branch-index').hidden = !!query;
    get('search-results').hidden = !query;
    var list = get('result-list');
    list.textContent = '';
    if (!query) return;
    var words = query.split(/\s+/);
    var matches = cards.filter(function (card) {
        var text = [card.title, card.english, card.diagram.join(' ')].join(' ').toLowerCase();
        return words.every(function (word) { return text.indexOf(word) >= 0; });
    });
    get('result-count').textContent = matches.length ? matches.length + ' 項符合' : '搵唔到。試吓短啲嘅字，例如「房屋」。';
    matches.forEach(function (card) { list.appendChild(cardButton(card, true)); });
}

function placeCrop(animate) {
    if (!currentCard) return;
    var frame = get('crop');
    var box = currentCard.box;
    var width = frame.clientWidth;
    var scale = width / (box[2] + (box[3] > 70 ? 124 : 84));
    var height = Math.max(116, Math.min(292, Math.round((box[3] + 61) * scale)));
    var imageWidth = referenceWidth * scale;
    var imageHeight = imageWidth * imageRatio;
    var verticalScale = imageHeight / referenceHeight;
    var left = Math.min(0, Math.max(width - imageWidth, width / 2 - (box[0] + box[2] / 2) * scale));
    var top = Math.min(0, Math.max(height - imageHeight, height / 2 - (box[1] + box[3] / 2) * verticalScale));
    frame.style.height = height + 2 + 'px';
    var image = get('crop-image');
    image.style.width = imageWidth + 'px';
    image.style.left = left + 'px';
    image.style.top = top + 'px';
    var outline = get('crop-outline');
    outline.style.left = left + box[0] * scale + 'px';
    outline.style.top = top + box[1] * verticalScale + 'px';
    outline.style.width = box[2] * scale + 'px';
    outline.style.height = box[3] * verticalScale + 'px';
    var layer = get('crop-layer');
    if (animate) {
        layer.classList.remove('crop-animate');
        layer.style.transformOrigin = (left + (box[0] + box[2] / 2) * scale) + 'px ' + (top + (box[1] + box[3] / 2) * verticalScale) + 'px';
        layer.offsetWidth;
        layer.classList.add('crop-animate');
    }
}

function sourceLink(url, text) {
    var link = element('a', text);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    return link;
}

function appendSources(list, keys) {
    list.textContent = '';
    keys.forEach(function (key) {
        var source = publicSources[key];
        var row = element('li');
        row.appendChild(sourceLink(source[1], source[0]));
        list.appendChild(row);
    });
}

function cardSources(card) {
    var list = get('detail-source-list');
    list.parentNode.hidden = !card.sources.length;
    appendSources(list, card.sources);
}

function showCard(card) {
    if (!currentCard) {
        pageScroll = window.scrollY;
        mapScroll = get('map-window').scrollTop;
    }
    currentCard = card;
    get('overview').hidden = true;
    get('detail-view').hidden = false;
    get('detail-view').style.setProperty('--branch-color', branchColor(card));
    var title = get('detail-title-text');
    title.className = 'tone-' + card.tone;
    title.textContent = card.title;
    get('crop-caption').textContent = card.title;
    get('crop').setAttribute('aria-label', '原圖放大：' + card.title + ' · ' + card.english);
    get('detail-english').textContent = card.english;
    get('detail-body').textContent = card.body;
    get('diagram-caption').textContent = comparisons.indexOf(card.id) >= 0 ? '並排比較' : timelines.indexOf(card.id) >= 0 ? '時間線／事件關係' : '一圖記住';
    var steps = get('diagram-steps');
    steps.textContent = '';
    card.diagram.forEach(function (step, i) {
        var li = element('li');
        li.appendChild(element('span', '0' + (i + 1), 'step-number'));
        li.appendChild(element('span', step));
        steps.appendChild(li);
    });
    get('exam-title').textContent = disputedDates.indexOf(card.id) >= 0 ? '考試易混：日期口徑' : '考試答題重點';
    get('exam-body').textContent = card.exam;
    var path = get('detail-path');
    path.textContent = '';
    var parents = [];
    var parent = byId[card.parent];
    while (parent && parent.parent) { parents.unshift(parent); parent = byId[parent.parent]; }
    parents.forEach(function (p) { path.appendChild(cardButton(p, false)); });
    var children = childrenOf(card.id);
    get('detail-children').hidden = !children.length;
    get('child-links').textContent = '';
    children.forEach(function (child) { get('child-links').appendChild(cardButton(child, false)); });
    var adjacent = get('adjacent');
    adjacent.textContent = '';
    var peers = card.parent ? childrenOf(card.parent) : [];
    var i = peers.indexOf(card);
    if (i >= 0 && peers[i - 1]) adjacent.appendChild(cardButton(peers[i - 1], false, '← 上一項'));
    else adjacent.appendChild(element('span'));
    if (i >= 0 && peers[i + 1]) adjacent.appendChild(cardButton(peers[i + 1], false, '下一項 →'));
    cardSources(card);
    placeCrop(true);
    window.scrollTo(0, 0);
    get('detail-title').focus({preventScroll: true});
}

function route() {
    var hash = window.location.hash.slice(1);
    var id = hash.indexOf('card-') === 0 ? hash.slice(5) : '';
    if (Object.prototype.hasOwnProperty.call(byId, id)) { showCard(byId[id]); return; }
    var restore = !!currentCard;
    currentCard = null;
    get('detail-view').hidden = true;
    get('overview').hidden = false;
    if (restore) get('map-window').scrollTop = mapScroll;
    if (hash === 'map' || hash === 'index' || hash === 'sources') get(hash).scrollIntoView();
    else if (restore) {
        window.scrollTo(0, pageScroll);
        if (lastTrigger && document.body.contains(lastTrigger)) lastTrigger.focus({preventScroll: true});
    }
}

function openCard(id, trigger) {
    if (!currentCard) lastTrigger = trigger;
    window.location.hash = 'card-' + id;
}

cards.forEach(function (card) { byId[card.id] = card; });
makeMap();
makeIndex();
appendSources(get('public-source-list'), Object.keys(publicSources));
get('query').addEventListener('input', search);
get('clear-search').onclick = function () { get('query').value = ''; search(); get('query').focus(); };
get('zoom-in').onclick = function () { setZoom(zoom + 1); };
get('zoom-out').onclick = function () { setZoom(zoom - 1); };
get('zoom-reset').onclick = function () { setZoom(0); };
get('back-to-map').onclick = function () { window.location.hash = 'map'; };
window.addEventListener('hashchange', route);
window.addEventListener('resize', function () { placeCrop(false); });
route();
