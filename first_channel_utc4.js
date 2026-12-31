(function () {
    'use strict';

    if (window.plugin_first_channel_utc4_ready) return;
    window.plugin_first_channel_utc4_ready = true;

    var PLUGIN_ID = 'first_channel_utc4';
    var PLUGIN_VERSION = '1.3.0';
    var PLUGIN_TITLE = 'Первый канал UTC+4';
    var DDD_PACKAGE = 'top.rootu.dddplayer';
    var DEFAULT_UA = 'Mozilla/5.0 (Linux; Android 11; TV) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    var WINK_UA = 'WINK/1.130.1 (AndroidTV/9) HlsWinkPlayer';
    var WINK_UA_ALT = 'WINK/1.40.3 (AndroidTV/9) HlsWinkPlayer';

    var STORAGE_KEYS = {
        source: 'first_ch_utc4_source',
        autoplay: 'first_ch_utc4_autoplay',
        tz: 'first_ch_utc4_tz',
        customUrl: 'first_ch_utc4_custom_url',
        proxy: 'first_ch_utc4_proxy',
        player: 'first_ch_utc4_player'
    };

    var ICON_SVG = '<svg height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="2" y="2" width="32" height="32" rx="7" stroke="currentColor" stroke-width="2.6"/>' +
        '<path d="M19.8 9.5L13.5 13.8V17.4L17.4 14.8V26.5H21.2V9.5H19.8Z" fill="currentColor"/>' +
        '</svg>';

    var SOURCES = [
        {
            id: 'utc4_saratov',
            title: 'Первый канал UTC+4 (МСК+1 · Саратов #1)',
            subtitle: 'Прямой эфир точно по времени UTC+4 (Грузия, Самара, Саратов, Ереван, Баку)',
            badge: 'UTC+4 · МСК+1',
            type: 'direct',
            url: 'https://rt-vlg-saratov-htlive.cdn.ngenix.net/hls/CH_R03_OTT_VLG_SARATOV_1TV/variant.m3u8',
            headers: {
                'User-Agent': WINK_UA
            }
        },
        {
            id: 'utc4_saratov_v2',
            title: 'Первый канал UTC+4 (МСК+1 · Саратов #2)',
            subtitle: 'Резервный HTTP-поток UTC+4 (Саратов v2)',
            badge: 'UTC+4 · Резерв 2',
            type: 'direct',
            url: 'http://rt-vlg-saratov-htlive.cdn.ngenix.net/hls/CH_R03_OTT_VLG_SARATOV_1TV/variant.m3u8?version=2',
            headers: {
                'User-Agent': WINK_UA_ALT
            }
        },
        {
            id: 'utc4_saratov_r03',
            title: 'Первый канал UTC+4 (МСК+1 · Саратов #3)',
            subtitle: 'Запасной канал UTC+4 (CH_R03_1TV)',
            badge: 'UTC+4 · Резерв 3',
            type: 'direct',
            url: 'https://rt-vlg-saratov-htlive.cdn.ngenix.net/hls/CH_R03_1TV/variant.m3u8',
            headers: {
                'User-Agent': WINK_UA
            }
        },
        {
            id: 'utc4_shift_from_plus2',
            title: 'Первый канал UTC+4 (сдвиг -1ч от +2 Урал)',
            subtitle: 'Эфир Урала (UTC+5) со сдвигом -1 час = ровно UTC+4',
            badge: 'UTC+4 · Архив -1ч',
            type: 'direct',
            url: 'https://zabava-htlive.cdn.ngenix.net/hls/CH_1TVSD_2/variant.m3u8?version=2&offset=-3600',
            headers: {
                'User-Agent': WINK_UA
            }
        },
        {
            id: 'utc4_shift_from_plus4',
            title: 'Первый канал UTC+4 (сдвиг -3ч от +4 Сибирь)',
            subtitle: 'Эфир +4 (UTC+7) со сдвигом -3 часа = ровно UTC+4',
            badge: 'UTC+4 · Архив -3ч',
            type: 'direct',
            url: 'https://zabava-htlive.cdn.ngenix.net/hls/CH_1TVSD_4/variant.m3u8?version=2&offset=-10800',
            headers: {
                'User-Agent': WINK_UA
            }
        },
        {
            id: 'orbit_plus_4_dash',
            title: 'Первый канал +4 к МСК (UTC+7 · DASH)',
            subtitle: 'Орбита +4 (Сибирь, на 3 часа впереди UTC+4), прямой DASH .mpd',
            badge: 'МСК+4 · UTC+7',
            type: 'direct',
            url: 'https://edge3.1internet.tv/dash-live2/streams/1tv-orbit-plus-4/1tv-orbit-plus-4.mpd',
            headers: {
                'User-Agent': DEFAULT_UA
            }
        },
        {
            id: 'orbit_plus_4_wink',
            title: 'Первый канал +4 к МСК (UTC+7 · HLS)',
            subtitle: 'Орбита +4 (Сибирь, на 3 часа впереди UTC+4)',
            badge: 'МСК+4 · HLS',
            type: 'direct',
            url: 'https://zabava-htlive.cdn.ngenix.net/hls/CH_1TVSD_4/variant.m3u8',
            headers: {
                'User-Agent': WINK_UA
            }
        },
        {
            id: 'msk',
            title: 'Первый канал (Москва · UTC+3)',
            subtitle: 'Московский эфир (отстаёт от UTC+4 на 1 час)',
            badge: 'МСК · UTC+3',
            type: 'direct',
            url: 'https://zabava-htlive.cdn.ngenix.net/hls/CH_1TVSD/variant.m3u8',
            headers: {
                'User-Agent': WINK_UA
            }
        },
        {
            id: 'ge_1tv',
            title: 'Первый канал Грузия (1TV.ge · UTC+4)',
            subtitle: 'Грузинский Первый канал, прямой открытый эфир UTC+4',
            badge: '1TV.ge · UTC+4',
            type: 'direct',
            url: 'https://tv.cdn.xsg.ge/gpb-1tv/index.m3u8',
            headers: {
                'User-Agent': DEFAULT_UA
            }
        },
        {
            id: 'custom',
            title: 'Свой поток (M3U8 / MPD)',
            subtitle: 'Воспроизвести ссылку из настроек плагина',
            badge: 'Свой URL',
            type: 'custom',
            headers: {
                'User-Agent': DEFAULT_UA
            }
        }
    ];

    var WEEKDAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    var MONTHS = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

    function pad2(num) {
        return num < 10 ? '0' + num : '' + num;
    }

    function isAndroidEnv() {
        var isPlatformAndroid = Lampa.Platform && typeof Lampa.Platform.is === 'function' && Lampa.Platform.is('android');
        var hasAndroidJS = typeof window.AndroidJS !== 'undefined';
        return Boolean(isPlatformAndroid || hasAndroidJS);
    }

    function getDefaultPlayerMode() {
        return isAndroidEnv() ? 'ddd' : 'auto';
    }

    function getPlayerMode() {
        var stored = Lampa.Storage.get(STORAGE_KEYS.player, '');
        if (!stored || stored === 'iptv' || stored === 'ddd_iptv') {
            return getDefaultPlayerMode();
        }
        return stored;
    }

    function getPlayerModeLabel(mode) {
        if (mode === 'ddd' || mode === 'android') return 'DDD Video Player (Android)';
        if (mode === 'inner') return 'Встроенный плеер Lampa';
        return 'Авто (из настроек Lampa)';
    }

    function getTzOffset() {
        var raw = Lampa.Storage.get(STORAGE_KEYS.tz, '4');
        var parsed = parseInt(raw, 10);
        return isNaN(parsed) ? 4 : parsed;
    }

    function formatTimeForOffset(offsetHours) {
        var shifted = new Date(Date.now() + offsetHours * 3600000);
        var hh = pad2(shifted.getUTCHours());
        var mm = pad2(shifted.getUTCMinutes());
        var ss = pad2(shifted.getUTCSeconds());
        var day = shifted.getUTCDate();
        var month = MONTHS[shifted.getUTCMonth()];
        var weekday = WEEKDAYS[shifted.getUTCDay()];
        var sign = offsetHours >= 0 ? '+' : '';

        return {
            time: hh + ':' + mm + ':' + ss,
            shortTime: hh + ':' + mm,
            date: weekday + ', ' + day + ' ' + month,
            label: 'UTC' + sign + offsetHours
        };
    }

    function findSourceById(id) {
        for (var i = 0; i < SOURCES.length; i++) {
            if (SOURCES[i].id === id) return SOURCES[i];
        }
        return SOURCES[0];
    }

    function getSavedSourceId() {
        var stored = Lampa.Storage.get(STORAGE_KEYS.source, 'utc4_saratov');
        for (var i = 0; i < SOURCES.length; i++) {
            if (SOURCES[i].id === stored) return stored;
        }
        return 'utc4_saratov';
    }

    function getCustomUrl() {
        return (Lampa.Storage.get(STORAGE_KEYS.customUrl, '') || '').trim();
    }

    function cloneHeaders(headers) {
        var out = {};
        if (!headers) return out;
        for (var key in headers) {
            if (Object.prototype.hasOwnProperty.call(headers, key)) {
                out[key] = headers[key];
            }
        }
        return out;
    }

    function buildDddPlaylist(currentTitle, currentUrl, currentHeaders) {
        var items = [
            {
                title: currentTitle,
                url: currentUrl,
                headers: cloneHeaders(currentHeaders)
            }
        ];

        var customUrl = getCustomUrl();

        for (var i = 0; i < SOURCES.length; i++) {
            var src = SOURCES[i];
            var candidateUrl = '';
            if (src.type === 'direct') {
                candidateUrl = src.url;
            } else if (src.type === 'custom' && customUrl) {
                candidateUrl = customUrl;
            }

            if (candidateUrl && candidateUrl !== currentUrl) {
                items.push({
                    title: src.title,
                    url: candidateUrl,
                    headers: cloneHeaders(src.headers)
                });
            }
        }

        return items;
    }

    function resetAndroidPlayerChoice() {
        if (Lampa.Android && typeof Lampa.Android.resetDefaultPlayer === 'function') {
            Lampa.Android.resetDefaultPlayer();
            Lampa.Noty.show('Выбор плеера Android сброшен. При запуске потока выберите DDD Video Player.');
            return true;
        }
        if (typeof window.AndroidJS !== 'undefined' && typeof window.AndroidJS.clearDefaultPlayer === 'function') {
            window.AndroidJS.clearDefaultPlayer();
            Lampa.Noty.show('Выбор плеера Android сброшен. При запуске потока выберите DDD Video Player.');
            return true;
        }
        Lampa.Noty.show('Сброс внешнего плеера доступен только в приложении Lampa на Android.');
        return false;
    }

    function launchPlayer(title, url, headers) {
        var playerMode = getPlayerMode();
        var onAndroid = isAndroidEnv();
        var useAndroidExternal = onAndroid && (playerMode === 'ddd' || playerMode === 'android');
        var playlistItems = buildDddPlaylist(title, url, headers);

        var playData = {
            title: title,
            url: url,
            headers: cloneHeaders(headers),
            playlist: playlistItems
        };

        if (useAndroidExternal) {
            playData.iptv = false;
            playData.need_check_live_stream = false;
            playData.player_package = DDD_PACKAGE;
        } else {
            playData.iptv = true;
            playData.need_check_live_stream = true;
        }

        var platformIsAndroid = Lampa.Platform && typeof Lampa.Platform.is === 'function' && Lampa.Platform.is('android');
        if (useAndroidExternal && !platformIsAndroid && typeof window.AndroidJS !== 'undefined' && typeof window.AndroidJS.openPlayer === 'function') {
            window.AndroidJS.openPlayer(url, JSON.stringify(playData));
            return;
        }

        if (Lampa.Player && typeof Lampa.Player.runas === 'function') {
            if (useAndroidExternal) {
                Lampa.Player.runas('android');
            } else if (playerMode === 'inner') {
                Lampa.Player.runas('inner');
            } else {
                var lampaPlayer = Lampa.Storage.field('player') || Lampa.Storage.field('player_iptv') || 'inner';
                Lampa.Player.runas(lampaPlayer);
            }
        }

        Lampa.Player.play(playData);

        if (Lampa.Player && typeof Lampa.Player.playlist === 'function') {
            Lampa.Player.playlist(playlistItems);
        }
    }

    function playSource(source, onStatusChange) {
        var modeLabel = getPlayerModeLabel(getPlayerMode());

        if (source.type === 'direct') {
            if (onStatusChange) onStatusChange('Запуск в «' + modeLabel + '»: ' + source.title);
            launchPlayer(source.title, source.url, source.headers);
            return;
        }

        if (source.type === 'custom') {
            var customUrl = getCustomUrl();
            if (!customUrl) {
                Lampa.Noty.show('Своя ссылка M3U8 не задана. Укажите её в настройках или нажмите «Указать M3U8».');
                if (onStatusChange) onStatusChange('Своя ссылка M3U8 не настроена');
                return;
            }
            if (onStatusChange) onStatusChange('Запуск своего потока в «' + modeLabel + '»...');
            launchPlayer('Первый канал UTC+4 (свой поток)', customUrl, source.headers);
        }
    }

    function addStyles() {
        if ($('#first-channel-utc4-style').length) return;

        var css = '' +
            '.fc-utc4 { padding: 1.5em 2em 3em 2em; }' +
            '.fc-utc4__hero { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 1.5em; padding: 1.6em 2em; margin-bottom: 1.8em; border-radius: 1em; background: linear-gradient(135deg, rgba(22, 92, 198, 0.35), rgba(14, 24, 48, 0.85)); border: 1px solid rgba(255, 255, 255, 0.14); }' +
            '.fc-utc4__brand { display: flex; align-items: center; gap: 1.2em; }' +
            '.fc-utc4__logo { width: 3.6em; height: 3.6em; border-radius: 0.8em; background: rgba(255, 255, 255, 0.12); display: flex; align-items: center; justify-content: center; font-size: 1.4em; font-weight: 700; color: #fff; flex-shrink: 0; }' +
            '.fc-utc4__title { font-size: 1.8em; font-weight: 700; margin-bottom: 0.2em; }' +
            '.fc-utc4__subtitle { font-size: 1em; color: rgba(255, 255, 255, 0.72); }' +
            '.fc-utc4__player-pill { display: inline-block; margin-top: 0.55em; padding: 0.25em 0.7em; border-radius: 0.4em; background: rgba(255, 255, 255, 0.14); font-size: 0.85em; font-weight: 600; color: #fff; }' +
            '.fc-utc4__clock-box { text-align: right; }' +
            '.fc-utc4__clock { font-size: 2.4em; font-weight: 700; letter-spacing: 0.04em; line-height: 1.1; }' +
            '.fc-utc4__date { font-size: 0.95em; color: rgba(255, 255, 255, 0.75); margin-top: 0.25em; }' +
            '.fc-utc4__msk { font-size: 0.85em; color: rgba(255, 255, 255, 0.55); margin-top: 0.15em; }' +
            '.fc-utc4__status { margin-bottom: 1.4em; padding: 0.85em 1.2em; border-radius: 0.6em; background: rgba(255, 255, 255, 0.07); font-size: 0.95em; color: rgba(255, 255, 255, 0.85); }' +
            '.fc-utc4__section-title { font-size: 1.15em; font-weight: 600; margin-bottom: 0.9em; color: rgba(255, 255, 255, 0.85); }' +
            '.fc-utc4__list { display: flex; flex-direction: column; gap: 0.8em; margin-bottom: 1.8em; }' +
            '.fc-utc4__item { display: flex; align-items: center; justify-content: space-between; gap: 1em; padding: 1.1em 1.4em; border-radius: 0.75em; background: rgba(255, 255, 255, 0.08); border: 2px solid transparent; transition: transform 0.15s ease, background 0.15s ease, border-color 0.15s ease; }' +
            '.fc-utc4__item.focus { background: rgba(255, 255, 255, 0.18); border-color: #ffffff; transform: scale(1.01); }' +
            '.fc-utc4__item-main { flex: 1; min-width: 0; }' +
            '.fc-utc4__item-title { font-size: 1.15em; font-weight: 600; margin-bottom: 0.25em; }' +
            '.fc-utc4__item-descr { font-size: 0.9em; color: rgba(255, 255, 255, 0.68); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }' +
            '.fc-utc4__badge { padding: 0.35em 0.75em; border-radius: 0.45em; background: rgba(22, 92, 198, 0.65); font-size: 0.85em; font-weight: 600; white-space: nowrap; }' +
            '.fc-utc4__actions { display: flex; flex-wrap: wrap; gap: 0.8em; }' +
            '.fc-utc4__btn { padding: 0.85em 1.4em; border-radius: 0.6em; background: rgba(255, 255, 255, 0.1); border: 2px solid transparent; font-size: 1em; font-weight: 600; }' +
            '.fc-utc4__btn.focus { background: #ffffff; color: #111111; }';

        $('body').append('<style id="first-channel-utc4-style">' + css + '</style>');
    }

    function FirstChannelComponent() {
        var scroll = new Lampa.Scroll({ mask: true, over: true });
        var html = $('<div class="fc-utc4"></div>');
        var lastFocus = null;
        var clockTimer = null;
        var statusEl = null;
        var clockEl = null;
        var dateEl = null;
        var mskEl = null;

        function setStatus(text) {
            if (statusEl) statusEl.text(text);
        }

        function updateClock() {
            var offset = getTzOffset();
            var local = formatTimeForOffset(offset);
            var msk = formatTimeForOffset(3);

            if (clockEl) clockEl.text(local.time);
            if (dateEl) dateEl.text(local.date + ' · ' + local.label);
            if (mskEl) mskEl.text('Москва (UTC+3): ' + msk.shortTime + ' · UTC+4 = МСК+1');
        }

        function buildUI() {
            html.empty();

            var tzOffset = getTzOffset();
            var tzSign = tzOffset >= 0 ? '+' : '';
            var defaultSourceId = getSavedSourceId();
            var customUrl = getCustomUrl();
            var playerLabel = getPlayerModeLabel(getPlayerMode());

            var hero = $(
                '<div class="fc-utc4__hero">' +
                    '<div class="fc-utc4__brand">' +
                        '<div class="fc-utc4__logo">' + ICON_SVG + '</div>' +
                        '<div>' +
                            '<div class="fc-utc4__title">Первый канал (UTC' + tzSign + tzOffset + ' · МСК+1)</div>' +
                            '<div class="fc-utc4__subtitle">Первые 5 потоков идут точно по времени UTC+4 (на 1 час впереди Москвы)</div>' +
                            '<div class="fc-utc4__player-pill"></div>' +
                        '</div>' +
                    '</div>' +
                    '<div class="fc-utc4__clock-box">' +
                        '<div class="fc-utc4__clock">--:--:--</div>' +
                        '<div class="fc-utc4__date">...</div>' +
                        '<div class="fc-utc4__msk">...</div>' +
                    '</div>' +
                '</div>'
            );

            hero.find('.fc-utc4__player-pill').text('Плеер: ' + playerLabel + ' · v' + PLUGIN_VERSION);
            clockEl = hero.find('.fc-utc4__clock');
            dateEl = hero.find('.fc-utc4__date');
            mskEl = hero.find('.fc-utc4__msk');

            statusEl = $('<div class="fc-utc4__status">Выберите любой из верхних 5 потоков UTC+4 (МСК+1). Внутри DDD Video Player можно переключать их кнопками Влево/Вправо.</div>');

            var listTitle = $('<div class="fc-utc4__section-title">Доступные потоки</div>');
            var list = $('<div class="fc-utc4__list"></div>');

            SOURCES.forEach(function (src) {
                var descr = src.subtitle;
                if (src.type === 'custom') {
                    descr = customUrl ? customUrl : 'Не задана — нажмите «Указать M3U8» ниже или настройте в параметрах';
                }

                var isDefault = src.id === defaultSourceId;
                var badgeText = isDefault ? src.badge + ' ★' : src.badge;

                var item = $(
                    '<div class="fc-utc4__item selector">' +
                        '<div class="fc-utc4__item-main">' +
                            '<div class="fc-utc4__item-title"></div>' +
                            '<div class="fc-utc4__item-descr"></div>' +
                        '</div>' +
                        '<div class="fc-utc4__badge"></div>' +
                    '</div>'
                );

                item.find('.fc-utc4__item-title').text(src.title);
                item.find('.fc-utc4__item-descr').text(descr);
                item.find('.fc-utc4__badge').text(badgeText);

                item.on('hover:focus', function () {
                    lastFocus = item[0];
                    scroll.update(item, true);
                });

                item.on('hover:enter', function () {
                    Lampa.Storage.set(STORAGE_KEYS.source, src.id);
                    playSource(src, setStatus);
                });

                if (isDefault && !lastFocus) {
                    lastFocus = item[0];
                }

                list.append(item);
            });

            var actionsTitle = $('<div class="fc-utc4__section-title">Управление</div>');
            var actions = $('<div class="fc-utc4__actions"></div>');

            var btnCustomUrl = $('<div class="fc-utc4__btn selector">Указать свою ссылку M3U8</div>');
            btnCustomUrl.on('hover:focus', function () {
                lastFocus = btnCustomUrl[0];
                scroll.update(btnCustomUrl, true);
            });
            btnCustomUrl.on('hover:enter', function () {
                if (Lampa.Input && typeof Lampa.Input.edit === 'function') {
                    Lampa.Input.edit({
                        title: 'Ссылка на поток Первого канала (.m3u8 / .mpd)',
                        value: getCustomUrl(),
                        free: true,
                        nosave: true
                    }, function (newValue) {
                        var cleaned = (newValue || '').trim();
                        Lampa.Storage.set(STORAGE_KEYS.customUrl, cleaned);
                        if (cleaned) {
                            Lampa.Storage.set(STORAGE_KEYS.source, 'custom');
                            Lampa.Noty.show('Ссылка сохранена');
                        } else {
                            Lampa.Noty.show('Ссылка очищена');
                        }
                        buildUI();
                        Lampa.Controller.toggle('content');
                    });
                } else {
                    Lampa.Noty.show('Откройте Настройки → Первый канал UTC+4 для ввода ссылки');
                }
            });

            var btnSettings = $('<div class="fc-utc4__btn selector">Настройки плагина</div>');
            btnSettings.on('hover:focus', function () {
                lastFocus = btnSettings[0];
                scroll.update(btnSettings, true);
            });
            btnSettings.on('hover:enter', function () {
                if (Lampa.Settings && typeof Lampa.Settings.create === 'function') {
                    Lampa.Settings.create(PLUGIN_ID);
                } else {
                    Lampa.Noty.show('Откройте Настройки → Первый канал UTC+4');
                }
            });

            actions.append(btnCustomUrl);
            actions.append(btnSettings);

            if (isAndroidEnv()) {
                var btnSelectDdd = $('<div class="fc-utc4__btn selector">Сбросить выбор плеера Android</div>');
                btnSelectDdd.on('hover:focus', function () {
                    lastFocus = btnSelectDdd[0];
                    scroll.update(btnSelectDdd, true);
                });
                btnSelectDdd.on('hover:enter', function () {
                    Lampa.Storage.set(STORAGE_KEYS.player, 'ddd');
                    resetAndroidPlayerChoice();
                    buildUI();
                    Lampa.Controller.toggle('content');
                });
                actions.append(btnSelectDdd);
            }

            html.append(hero);
            html.append(statusEl);
            html.append(listTitle);
            html.append(list);
            html.append(actionsTitle);
            html.append(actions);

            updateClock();
        }

        this.create = function () {
            addStyles();
            scroll.minus();
            buildUI();
            scroll.append(html);

            if (clockTimer) clearInterval(clockTimer);
            clockTimer = setInterval(updateClock, 1000);

            this.activity.loader(false);
            this.activity.toggle();

            return this.render();
        };

        this.start = function () {
            if (Lampa.Activity.active().activity !== this.activity) return;

            var nav = window.Navigator;

            Lampa.Controller.add('content', {
                toggle: function () {
                    Lampa.Controller.collectionSet(scroll.render());
                    Lampa.Controller.collectionFocus(lastFocus || false, scroll.render());
                },
                left: function () {
                    if (nav && nav.canmove('left')) nav.move('left');
                    else Lampa.Controller.toggle('menu');
                },
                right: function () {
                    if (nav && nav.canmove('right')) nav.move('right');
                },
                up: function () {
                    if (nav && nav.canmove('up')) nav.move('up');
                    else Lampa.Controller.toggle('head');
                },
                down: function () {
                    if (nav && nav.canmove('down')) nav.move('down');
                },
                back: function () {
                    Lampa.Activity.backward();
                }
            });

            Lampa.Controller.toggle('content');
        };

        this.pause = function () {};
        this.stop = function () {};

        this.render = function () {
            return scroll.render();
        };

        this.destroy = function () {
            if (clockTimer) {
                clearInterval(clockTimer);
                clockTimer = null;
            }
            scroll.destroy();
            html.remove();
        };
    }

    function registerSettings() {
        if (!Lampa.SettingsApi) return;

        Lampa.SettingsApi.addComponent({
            component: PLUGIN_ID,
            name: PLUGIN_TITLE,
            icon: ICON_SVG
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: STORAGE_KEYS.source,
                type: 'select',
                values: {
                    utc4_saratov: 'Первый канал UTC+4 (МСК+1 · Саратов #1)',
                    utc4_saratov_v2: 'Первый канал UTC+4 (МСК+1 · Саратов #2)',
                    utc4_saratov_r03: 'Первый канал UTC+4 (МСК+1 · Саратов #3)',
                    utc4_shift_from_plus2: 'Первый канал UTC+4 (сдвиг -1ч от +2 Урал)',
                    utc4_shift_from_plus4: 'Первый канал UTC+4 (сдвиг -3ч от +4 Сибирь)',
                    orbit_plus_4_dash: 'Первый канал +4 к МСК (UTC+7 · DASH)',
                    orbit_plus_4_wink: 'Первый канал +4 к МСК (UTC+7 · HLS)',
                    msk: 'Первый канал (Москва · UTC+3)',
                    ge_1tv: 'Первый канал Грузия (1TV.ge · UTC+4)',
                    custom: 'Свой поток (M3U8 / MPD)'
                },
                default: 'utc4_saratov'
            },
            field: {
                name: 'Источник по умолчанию',
                description: 'Для часового пояса UTC+4 (Грузия, Самара, Саратов, Ереван, Баку) выбирайте «UTC+4 (МСК+1)»'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: STORAGE_KEYS.autoplay,
                type: 'trigger',
                default: false
            },
            field: {
                name: 'Сразу запускать плеер',
                description: 'При нажатии в меню сразу открывать эфир без экрана выбора потока'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: STORAGE_KEYS.tz,
                type: 'select',
                values: {
                    '0': 'UTC+0',
                    '2': 'UTC+2',
                    '3': 'UTC+3 (Москва)',
                    '4': 'UTC+4 (Грузия / Самара / Саратов / Ереван / Баку)',
                    '5': 'UTC+5 (Екатеринбург)',
                    '6': 'UTC+6 (Омск)',
                    '7': 'UTC+7 (Красноярск / МСК+4)',
                    '8': 'UTC+8 (Иркутск)',
                    '9': 'UTC+9 (Якутск)',
                    '10': 'UTC+10 (Владивосток)'
                },
                default: '4'
            },
            field: {
                name: 'Часовой пояс часов',
                description: 'Отображаемое время на экране канала (по умолчанию UTC+4)'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: STORAGE_KEYS.customUrl,
                type: 'input',
                values: '',
                default: ''
            },
            field: {
                name: 'Своя ссылка M3U8 / MPD',
                description: 'Прямой URL потока Первого канала, если нужен собственный источник'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: STORAGE_KEYS.player,
                type: 'select',
                values: {
                    ddd: 'DDD Video Player (Android)',
                    auto: 'Авто (как в настройках Lampa)',
                    inner: 'Встроенный плеер Lampa'
                },
                default: getDefaultPlayerMode()
            },
            field: {
                name: 'Плеер для эфира',
                description: 'На Android по умолчанию открывается через DDD Video Player'
            }
        });
    }

    function addMenuButton() {
        if ($('.menu .menu__item[data-action="' + PLUGIN_ID + '"]').length) return;

        var button = $(
            '<li class="menu__item selector" data-action="' + PLUGIN_ID + '">' +
                '<div class="menu__ico">' + ICON_SVG + '</div>' +
                '<div class="menu__text">Первый UTC+4</div>' +
            '</li>'
        );

        button.on('hover:enter', function () {
            var autoplay = Lampa.Storage.get(STORAGE_KEYS.autoplay, false);
            if (autoplay) {
                playSource(findSourceById(getSavedSourceId()));
                return;
            }

            Lampa.Activity.push({
                url: '',
                title: PLUGIN_TITLE,
                component: PLUGIN_ID,
                page: 1
            });
        });

        $('.menu .menu__list').eq(0).append(button);
    }

    function startPlugin() {
        if (Lampa.Manifest) {
            Lampa.Manifest.plugins = {
                type: 'other',
                version: PLUGIN_VERSION,
                name: PLUGIN_TITLE,
                description: 'Прямой эфир Первого канала точно по времени UTC+4 (МСК+1) для DDD Video Player',
                component: PLUGIN_ID
            };
        }

        Lampa.Component.add(PLUGIN_ID, FirstChannelComponent);
        registerSettings();

        if (window.appready) {
            addMenuButton();
        } else {
            Lampa.Listener.follow('app', function (e) {
                if (e.type === 'ready') addMenuButton();
            });
        }
    }

    startPlugin();
})();
