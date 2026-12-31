(function () {
    'use strict';

    if (window.plugin_first_channel_utc4_ready) return;
    window.plugin_first_channel_utc4_ready = true;

    var PLUGIN_ID = 'first_channel_utc4';
    var PLUGIN_VERSION = '1.7.0';
    var PLUGIN_TITLE = 'Первый канал UTC+4';
    var DEFAULT_UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';

    var STORAGE_KEYS = {
        source: 'first_ch_utc4_source',
        autoplay: 'first_ch_utc4_autoplay',
        tz: 'first_ch_utc4_tz',
        customUrl: 'first_ch_utc4_custom_url',
        player: 'first_ch_utc4_player'
    };

    var ICON_SVG = '<svg height="36" viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">' +
        '<rect x="2" y="2" width="32" height="32" rx="7" stroke="currentColor" stroke-width="2.6"/>' +
        '<path d="M19.8 9.5L13.5 13.8V17.4L17.4 14.8V26.5H21.2V9.5H19.8Z" fill="currentColor"/>' +
        '</svg>';

    var SOURCES = [
        {
            id: 'rutube_hd',
            title: 'Первый канал HD (Москва · Rutube HLS)',
            subtitle: 'Прямой HLS (.m3u8) без CORS и 403 — отлично для Apple TV / Luxo',
            badge: 'HD · HLS',
            type: 'direct',
            url: 'https://bl.rutube.ru/livestream/c58f502c7bb34a8fcdd976b221fca292/index.m3u8?s=1iltbAbbAZx8jJu647DwHA&e=2098703343&scheme=https'
        },
        {
            id: 'europa_hd',
            title: 'Первый канал Европа HD (1080p · HLS)',
            subtitle: 'Открытый 1080p HLS (.m3u8) без геоблока — работает на Apple TV',
            badge: '1080p · HLS',
            type: 'direct',
            url: 'https://streaming.thestream.cyou/live/210-req_offset_28000000-req_window_0_v5.m3u8'
        },
        {
            id: '1tv_msk_dash',
            title: 'Первый канал HD (Москва · 1tv.ru DASH)',
            subtitle: 'Прямой поток 1tv.ru (edge4.1internet.tv · для tvOS Universal / Pro)',
            badge: '1tv.ru · МСК',
            type: 'direct',
            url: 'https://edge4.1internet.tv/dash-live2/streams/1tv-dvr/1tvdash.mpd'
        },
        {
            id: '1tv_orbit_plus_4_dash',
            title: 'Первый канал HD (Орбита +4 · 1tv.ru DASH)',
            subtitle: 'Прямой поток Орбита +4 (edge3.1internet.tv · для tvOS Universal / Pro)',
            badge: '1tv.ru · +4',
            type: 'direct',
            url: 'https://edge3.1internet.tv/dash-live2/streams/1tv-orbit-plus-4/1tv-orbit-plus-4.mpd'
        },
        {
            id: 'smayl_hd',
            title: 'Первый канал HD (открытый поток #1)',
            subtitle: 'Прямой открытый поток без токенов и геоблока',
            badge: 'HD · Резерв 1',
            type: 'direct',
            url: 'http://91.205.196.18:8000/play/a014'
        },
        {
            id: 'open_hls_1',
            title: 'Первый канал (открытый HLS #2)',
            subtitle: 'Публичный HLS (.m3u8) резерв',
            badge: 'HLS · Резерв 2',
            type: 'direct',
            url: 'http://45.153.24.78/1TV/index.m3u8'
        },
        {
            id: 'open_hls_2',
            title: 'Первый канал (открытый HLS #3)',
            subtitle: 'Публичный HLS (.m3u8) запасной сервер',
            badge: 'HLS · Резерв 3',
            type: 'direct',
            url: 'http://178.217.49.7/1/index.m3u8'
        },
        {
            id: 'ge_1tv',
            title: 'Первый канал Грузия (1TV.ge · UTC+4)',
            subtitle: 'Открытый HLS (.m3u8) в часовом поясе UTC+4',
            badge: '1TV.ge · UTC+4',
            type: 'direct',
            url: 'https://tv.cdn.xsg.ge/gpb-1tv/index.m3u8'
        },
        {
            id: 'custom',
            title: 'Свой поток (M3U8 / MPD)',
            subtitle: 'Воспроизвести свою ссылку из настроек',
            badge: 'Свой URL',
            type: 'custom'
        }
    ];

    var WEEKDAYS = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
    var MONTHS = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];

    function pad2(num) {
        return num < 10 ? '0' + num : '' + num;
    }

    function isAppleTvEnv() {
        if (!Lampa.Platform || typeof Lampa.Platform.is !== 'function') return false;
        return Boolean(Lampa.Platform.is('apple_tv') || Lampa.Platform.is('apple'));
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
        var stored = Lampa.Storage.get(STORAGE_KEYS.source, 'rutube_hd');
        for (var i = 0; i < SOURCES.length; i++) {
            if (SOURCES[i].id === stored) return stored;
        }
        return 'rutube_hd';
    }

    function getCustomUrl() {
        return (Lampa.Storage.get(STORAGE_KEYS.customUrl, '') || '').trim();
    }

    function resolveTargetPlayer() {
        var mode = Lampa.Storage.get(STORAGE_KEYS.player, 'auto');
        var lampaMainPlayer = Lampa.Storage.field('player') || '';

        if (isAppleTvEnv()) {
            if (!mode || mode === 'auto' || mode === 'iptv' || mode === 'ddd' || mode === 'ddd_iptv' || mode === 'android' || mode === 'inner') {
                return lampaMainPlayer && lampaMainPlayer !== 'inner' ? lampaMainPlayer : 'tvos';
            }
            return mode;
        }

        if (!mode || mode === 'auto' || mode === 'iptv') {
            return lampaMainPlayer || 'inner';
        }
        if (mode === 'ddd' || mode === 'ddd_iptv') {
            return 'android';
        }
        return mode;
    }

    function launchPlayer(title, url) {
        var targetPlayer = resolveTargetPlayer();
        var playItem = {
            title: title,
            url: url,
            headers: {
                'User-Agent': DEFAULT_UA
            }
        };

        var playData = {
            title: title,
            url: url,
            headers: {
                'User-Agent': DEFAULT_UA
            },
            playlist: [playItem]
        };

        // Не передаём iptv: true, чтобы Lampa/Luxo на Apple TV и Android
        // запускала именно основной плеер (Встроенный tvOS Universal / DDD), а не HTML5 inner!
        if (Lampa.Player && typeof Lampa.Player.runas === 'function') {
            Lampa.Player.runas(targetPlayer);
        }

        Lampa.Player.play(playData);

        if (Lampa.Player && typeof Lampa.Player.playlist === 'function') {
            Lampa.Player.playlist([playItem]);
        }
    }

    function playSource(source, onStatusChange) {
        var targetPlayer = resolveTargetPlayer();

        if (source.type === 'direct') {
            if (onStatusChange) onStatusChange('Запуск [' + source.title + '] → плеер: ' + targetPlayer);
            launchPlayer(source.title, source.url);
            return;
        }

        if (source.type === 'custom') {
            var customUrl = getCustomUrl();
            if (!customUrl) {
                Lampa.Noty.show('Своя ссылка не задана. Нажмите «Указать свою ссылку M3U8».');
                if (onStatusChange) onStatusChange('Своя ссылка не настроена');
                return;
            }
            if (onStatusChange) onStatusChange('Запуск своего потока → плеер: ' + targetPlayer);
            launchPlayer('Первый канал (свой поток)', customUrl);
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
            if (mskEl) mskEl.text('Москва (UTC+3): ' + msk.time);
        }

        function buildUI() {
            html.empty();

            var tzOffset = getTzOffset();
            var tzSign = tzOffset >= 0 ? '+' : '';
            var defaultSourceId = getSavedSourceId();
            var customUrl = getCustomUrl();
            var targetPlayer = resolveTargetPlayer();

            var hero = $(
                '<div class="fc-utc4__hero">' +
                    '<div class="fc-utc4__brand">' +
                        '<div class="fc-utc4__logo">' + ICON_SVG + '</div>' +
                        '<div>' +
                            '<div class="fc-utc4__title">Первый канал (UTC' + tzSign + tzOffset + ')</div>' +
                            '<div class="fc-utc4__subtitle">Прямые потоки без CORS · Запуск через основной плеер tvOS / Android</div>' +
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

            hero.find('.fc-utc4__player-pill').text('Плеер: ' + targetPlayer + ' · v' + PLUGIN_VERSION);
            clockEl = hero.find('.fc-utc4__clock');
            dateEl = hero.find('.fc-utc4__date');
            mskEl = hero.find('.fc-utc4__msk');

            statusEl = $('<div class="fc-utc4__status">Выберите поток сверху — запустится сразу в нативном плеере (' + targetPlayer + ').</div>');

            var listTitle = $('<div class="fc-utc4__section-title">Доступные потоки</div>');
            var list = $('<div class="fc-utc4__list"></div>');

            SOURCES.forEach(function (src) {
                var descr = src.subtitle;
                if (src.type === 'custom') {
                    descr = customUrl ? customUrl : 'Не задана — нажмите «Указать M3U8» ниже';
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
                    rutube_hd: 'Первый канал HD (Москва · Rutube HLS)',
                    europa_hd: 'Первый канал Европа HD (1080p · HLS)',
                    '1tv_msk_dash': 'Первый канал HD (Москва · 1tv.ru DASH)',
                    '1tv_orbit_plus_4_dash': 'Первый канал HD (Орбита +4 · 1tv.ru DASH)',
                    smayl_hd: 'Первый канал HD (открытый #1)',
                    open_hls_1: 'Первый канал (открытый HLS #2)',
                    open_hls_2: 'Первый канал (открытый HLS #3)',
                    ge_1tv: 'Первый канал Грузия (1TV.ge · UTC+4)',
                    custom: 'Свой поток (M3U8 / MPD)'
                },
                default: 'rutube_hd'
            },
            field: {
                name: 'Источник по умолчанию',
                description: 'Какой поток выделять основным'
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
                description: 'При нажатии в меню сразу открывать эфир'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: STORAGE_KEYS.tz,
                type: 'select',
                values: {
                    '3': 'UTC+3 (Москва)',
                    '4': 'UTC+4 (Грузия / Самара / Ереван / Баку)'
                },
                default: '4'
            },
            field: {
                name: 'Часовой пояс часов',
                description: 'Основное время на экране'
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
                description: 'Прямой URL потока'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: STORAGE_KEYS.player,
                type: 'select',
                values: {
                    auto: 'Авто (основной плеер Lampa / tvOS Universal)',
                    tvos: 'Встроенный tvOS Universal',
                    tvospro: 'Встроенный tvOS Pro',
                    tvosl: 'Встроенный tvOS Online',
                    vlc: 'VLC',
                    infuse: 'Infuse',
                    android: 'Android (DDD Video Player)'
                },
                default: 'auto'
            },
            field: {
                name: 'Плеер для эфира',
                description: 'На Apple TV / Luxo используйте «Авто» или «Встроенный tvOS Universal»'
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
                description: 'Первый канал (Apple TV / Luxo tvOS Universal и Android)',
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
