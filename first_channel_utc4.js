(function () {
    'use strict';

    if (window.plugin_first_channel_utc4_ready) return;
    window.plugin_first_channel_utc4_ready = true;

    var PLUGIN_ID = 'first_channel_utc4';
    var PLUGIN_VERSION = '1.6.0';
    var PLUGIN_TITLE = 'Первый канал UTC+4';
    var DDD_PACKAGE = 'top.rootu.dddplayer';
    var DEFAULT_UA = 'Mozilla/5.0 (Linux; Android 11; TV) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
    var WINK_UA = 'WINK/1.130.1 (AndroidTV/9) HlsWinkPlayer';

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
            id: '1tv_orbit_plus_4_hls',
            title: '1tv.ru · Орбита +4 (HLS · официальный)',
            subtitle: 'stream.1tv.ru/api/playlist/1tv-orbit-plus-4 (для tvOS Universal / Pro)',
            badge: '1tv.ru · +4 HLS',
            type: '1tv_api',
            format: 'hls',
            channel: '1tv-orbit-plus-4',
            directFallbackDash: 'https://edge3.1internet.tv/dash-live2/streams/1tv-orbit-plus-4/1tv-orbit-plus-4.mpd',
            headers: {
                'User-Agent': DEFAULT_UA
            }
        },
        {
            id: '1tv_orbit_plus_4_dash',
            title: '1tv.ru · Орбита +4 (DASH .mpd · tvOS Universal / Pro)',
            subtitle: 'Официальный MPEG-DASH поток Орбиты +4 без токена HLS',
            badge: '1tv.ru · +4 DASH',
            type: '1tv_api',
            format: 'mpd',
            channel: '1tv-orbit-plus-4',
            directFallbackDash: 'https://edge3.1internet.tv/dash-live2/streams/1tv-orbit-plus-4/1tv-orbit-plus-4.mpd',
            headers: {
                'User-Agent': DEFAULT_UA
            }
        },
        {
            id: '1tv_orbit_plus_4_direct',
            title: '1tv.ru · Орбита +4 (прямой CDN · без API)',
            subtitle: 'edge3.1internet.tv/dash-live2/streams/1tv-orbit-plus-4 (tvOS Universal / Pro)',
            badge: '1tv CDN · +4',
            type: 'direct',
            url: 'https://edge3.1internet.tv/dash-live2/streams/1tv-orbit-plus-4/1tv-orbit-plus-4.mpd',
            headers: {
                'User-Agent': DEFAULT_UA
            }
        },
        {
            id: '1tv_orbit_plus_1',
            title: '1tv.ru · Орбита +1 (МСК+1 = UTC+4)',
            subtitle: 'Официальный поток stream.1tv.ru/api/playlist/1tv-orbit-plus-1',
            badge: '1tv.ru · +1',
            type: '1tv_api',
            format: 'hls',
            channel: '1tv-orbit-plus-1',
            directFallbackDash: 'https://edge3.1internet.tv/dash-live2/streams/1tv-orbit-plus-1/1tv-orbit-plus-1.mpd',
            headers: {
                'User-Agent': DEFAULT_UA
            }
        },
        {
            id: '1tv_orbit_plus_2',
            title: '1tv.ru · Орбита +2 (МСК+2 = UTC+5)',
            subtitle: 'Официальный поток stream.1tv.ru/api/playlist/1tv-orbit-plus-2',
            badge: '1tv.ru · +2',
            type: '1tv_api',
            format: 'hls',
            channel: '1tv-orbit-plus-2',
            directFallbackDash: 'https://edge3.1internet.tv/dash-live2/streams/1tv-orbit-plus-2/1tv-orbit-plus-2.mpd',
            headers: {
                'User-Agent': DEFAULT_UA
            }
        },
        {
            id: 'utc4_saratov_wink',
            title: 'Первый канал UTC+4 (HLS · МСК+1 Саратов)',
            subtitle: 'Прямой HLS (.m3u8) точно по времени UTC+4 (с VPN РФ)',
            badge: 'UTC+4 · HLS',
            type: 'direct',
            url: 'https://rt-vlg-saratov-htlive.cdn.ngenix.net/hls/CH_R03_OTT_VLG_SARATOV_1TV/variant.m3u8',
            headers: {
                'User-Agent': WINK_UA
            }
        },
        {
            id: 'utc4_shift_from_plus2',
            title: 'Первый канал UTC+4 (HLS · сдвиг -1ч от +2)',
            subtitle: 'HLS (.m3u8) Урал (UTC+5) со сдвигом -1ч = UTC+4 (с VPN РФ)',
            badge: 'UTC+4 · -1ч',
            type: 'direct',
            url: 'https://zabava-htlive.cdn.ngenix.net/hls/CH_1TVSD_2/variant.m3u8?version=2&offset=-3600',
            headers: {
                'User-Agent': WINK_UA
            }
        },
        {
            id: '1tv_msk',
            title: '1tv.ru · Москва (1tvch · UTC+3)',
            subtitle: 'Основной московский эфир с официального сайта 1tv.ru',
            badge: '1tv.ru · МСК',
            type: '1tv_api',
            format: 'hls',
            channel: '1tvch',
            directFallbackDash: 'https://edge4.1internet.tv/dash-live2/streams/1tv-dvr/1tvdash.mpd',
            headers: {
                'User-Agent': DEFAULT_UA
            }
        },
        {
            id: 'custom',
            title: 'Свой поток (M3U8 / MPD)',
            subtitle: 'Вставьте свою ссылку на поток Первого канала',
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

    function isAppleTvEnv() {
        if (!Lampa.Platform || typeof Lampa.Platform.is !== 'function') return false;
        return Boolean(Lampa.Platform.is('apple_tv') || Lampa.Platform.is('apple'));
    }

    function getDefaultPlayerMode() {
        if (isAppleTvEnv()) return 'tvos';
        if (isAndroidEnv()) return 'ddd';
        return 'auto';
    }

    function getPlayerMode() {
        var stored = Lampa.Storage.get(STORAGE_KEYS.player, '');
        if (!stored || stored === 'iptv' || stored === 'ddd_iptv') {
            return getDefaultPlayerMode();
        }
        // На Apple TV автомиграция Android-значений ('ddd', 'android') -> 'tvos' (Встроенный tvOS Universal)
        if (isAppleTvEnv() && (stored === 'ddd' || stored === 'android')) {
            return 'tvos';
        }
        return stored;
    }

    // Встроенный tvOS Online (tvosl / AVPlayer) поддерживает только HLS (.m3u8),
    // а tvOS Universal (tvos), tvOS Pro (tvospro), VLC и Infuse поддерживают и HLS, и DASH (.mpd).
    function isStrictHlsOnlyPlayer() {
        if (!isAppleTvEnv()) return false;
        var mode = getPlayerMode();
        if (mode === 'tvosl' || mode === 'inner') return true;
        if (mode === 'auto') {
            var lampaPl = Lampa.Storage.field('player') || 'tvos';
            return lampaPl === 'tvosl' || lampaPl === 'inner';
        }
        return false;
    }

    function getPlayerModeLabel(mode) {
        if (isAppleTvEnv()) {
            if (mode === 'tvos') return 'Встроенный tvOS Universal';
            if (mode === 'tvospro') return 'Встроенный tvOS Pro';
            if (mode === 'tvosl') return 'Встроенный tvOS Online';
            if (mode === 'tvosSelect') return 'Внешний (Apple TV)';
            if (mode === 'infuse') return 'Infuse (Apple TV)';
            if (mode === 'vlc') return 'VLC (Apple TV)';
            if (mode === 'senplayer') return 'SenPlayer (Apple TV)';
            if (mode === 'inner') return 'Встроенный плеер Lampa';
            return 'Авто (Apple TV)';
        }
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

    function applyProxy(url) {
        var proxy = (Lampa.Storage.get(STORAGE_KEYS.proxy, '') || '').trim();
        if (!proxy) return url;
        if (proxy.slice(-1) === '=' || proxy.slice(-1) === '?') {
            return proxy + encodeURIComponent(url);
        }
        return proxy + url;
    }

    function findSourceById(id) {
        for (var i = 0; i < SOURCES.length; i++) {
            if (SOURCES[i].id === id) return SOURCES[i];
        }
        return SOURCES[0];
    }

    function getSavedSourceId() {
        var stored = Lampa.Storage.get(STORAGE_KEYS.source, '1tv_orbit_plus_4_hls');
        for (var i = 0; i < SOURCES.length; i++) {
            if (SOURCES[i].id === stored) return stored;
        }
        return '1tv_orbit_plus_4_hls';
    }

    function getCustomUrl() {
        return (Lampa.Storage.get(STORAGE_KEYS.customUrl, '') || '').trim();
    }

    function parseJsonSafe(raw) {
        if (raw && typeof raw === 'object') return raw;
        if (typeof raw === 'string') {
            var trimmed = raw.trim();
            if (!trimmed) return null;
            try {
                return JSON.parse(trimmed);
            } catch (e) {
                return null;
            }
        }
        return null;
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

    function appendSessionToken(streamUrl, sessionToken, sessionExpire) {
        if (!sessionToken) return streamUrl;
        var rawToken = ('' + sessionToken).trim();
        var safeToken = rawToken.indexOf('%') !== -1 ? rawToken : encodeURIComponent(rawToken);
        var result = streamUrl;

        if (sessionExpire && result.indexOf('e=') === -1) {
            result += (result.indexOf('?') === -1 ? '?' : '&') + 'e=' + encodeURIComponent('' + sessionExpire);
        }

        if (result.indexOf('&s=') !== -1 || result.indexOf('?s=') !== -1) {
            return result.replace(/([?&])s=[^&]*/, '$1s=' + safeToken);
        }

        var sep = result.indexOf('?') === -1 ? '?' : '&';
        return result + sep + 's=' + safeToken;
    }

    function requestJsonNoCors(url, timeoutMs, onOk, onErr) {
        var net = new Lampa.Reguest();
        net.timeout(timeoutMs || 10000);
        var finalUrl = applyProxy(url);

        var handleSuccess = function (raw) {
            var parsed = parseJsonSafe(raw);
            if (parsed) {
                onOk(parsed);
            } else {
                onErr('Некорректный ответ от 1tv.ru');
            }
        };

        var reqParams = {
            dataType: 'text',
            headers: {
                'User-Agent': DEFAULT_UA,
                'Referer': 'https://www.1tv.ru/'
            }
        };

        if (typeof net.native === 'function') {
            net.native(finalUrl, handleSuccess, function () {
                var fallbackNet = new Lampa.Reguest();
                fallbackNet.timeout(timeoutMs || 10000);
                fallbackNet.silent(finalUrl, handleSuccess, onErr, false, { dataType: 'text' });
            }, false, reqParams);
        } else {
            net.silent(finalUrl, handleSuccess, onErr, false, { dataType: 'text' });
        }
    }

    function resolveOfficialOrbit(source, onSuccess, onError) {
        var rnd = Math.floor(Math.random() * 100000) + 1;
        var playlistUrl = 'https://stream.1tv.ru/api/playlist/' + source.channel + '_as_array.json?r=' + rnd;
        var hlsOnly = isStrictHlsOnlyPlayer();

        requestJsonNoCors(playlistUrl, 10000, function (data) {
            var mpdList = data && data.mpd && data.mpd.length ? data.mpd : null;
            var hlsList = data && data.hls && data.hls.length ? data.hls : null;

            if (source.format === 'mpd' && !hlsOnly && mpdList && mpdList[0]) {
                var mpdUrl = mpdList[0];
                if (mpdUrl.indexOf('georestrictions') !== -1) {
                    onError('1tv.ru (' + source.channel + '): геоблок за пределами РФ.');
                    return;
                }
                onSuccess(mpdUrl, '1tv.ru DASH · ' + source.channel);
                return;
            }

            var streamUrl = hlsList ? hlsList[0] : ((!hlsOnly && mpdList) ? mpdList[0] : '');

            if (!streamUrl) {
                if (!hlsOnly && source.directFallbackDash) {
                    onSuccess(source.directFallbackDash, 'Прямой CDN ' + source.channel);
                    return;
                }
                onError('1tv.ru не вернул поток для орбиты ' + source.channel + '.');
                return;
            }

            if (streamUrl.indexOf('georestrictions') !== -1) {
                onError('1tv.ru (' + source.channel + '): геоблок за пределами РФ. Включите VPN РФ.');
                return;
            }

            if (streamUrl.indexOf('.mpd') !== -1 && streamUrl.indexOf('.m3u8') === -1) {
                onSuccess(streamUrl, '1tv.ru DASH · ' + source.channel);
                return;
            }

            var sessionUrl = 'https://stream.1tv.ru/get_hls_session?r=' + rnd;
            requestJsonNoCors(sessionUrl, 8000, function (sessionData) {
                var token = sessionData && sessionData.s ? sessionData.s : '';
                var expire = sessionData && sessionData.e ? sessionData.e : '';
                if (token) {
                    onSuccess(appendSessionToken(streamUrl, token, expire), '1tv.ru HLS + s-токен · ' + source.channel);
                } else if (!hlsOnly && mpdList && mpdList[0]) {
                    onSuccess(mpdList[0], '1tv.ru DASH (без токена) · ' + source.channel);
                } else {
                    onSuccess(streamUrl, '1tv.ru HLS · ' + source.channel);
                }
            }, function () {
                if (!hlsOnly && mpdList && mpdList[0]) {
                    onSuccess(mpdList[0], '1tv.ru DASH (резерв) · ' + source.channel);
                } else if (!hlsOnly && source.directFallbackDash) {
                    onSuccess(source.directFallbackDash, 'Прямой CDN · ' + source.channel);
                } else {
                    onSuccess(streamUrl, '1tv.ru HLS (без s-токена) · ' + source.channel);
                }
            });
        }, function () {
            if (!hlsOnly && source.directFallbackDash) {
                onSuccess(source.directFallbackDash, 'Прямой CDN · ' + source.channel);
                return;
            }
            onError('Не удалось подключиться к stream.1tv.ru для ' + source.channel + '.');
        });
    }

    function resetAndroidPlayerChoice() {
        if (Lampa.Android && typeof Lampa.Android.resetDefaultPlayer === 'function') {
            Lampa.Android.resetDefaultPlayer();
            Lampa.Noty.show('Выбор плеера Android сброшен.');
            return true;
        }
        if (typeof window.AndroidJS !== 'undefined' && typeof window.AndroidJS.clearDefaultPlayer === 'function') {
            window.AndroidJS.clearDefaultPlayer();
            Lampa.Noty.show('Выбор плеера Android сброшен.');
            return true;
        }
        return false;
    }

    function launchPlayer(title, url, headers) {
        var playerMode = getPlayerMode();
        var onAndroid = isAndroidEnv();
        var onAppleTv = isAppleTvEnv();
        var useAndroidExternal = onAndroid && (playerMode === 'ddd' || playerMode === 'android');

        var playItem = {
            title: title,
            url: url,
            headers: cloneHeaders(headers)
        };

        var playData = {
            title: title,
            url: url,
            headers: cloneHeaders(headers),
            playlist: [playItem]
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
            if (onAppleTv) {
                var targetApplePlayer = playerMode === 'auto' ? (Lampa.Storage.field('player') || 'tvos') : playerMode;
                Lampa.Player.runas(targetApplePlayer);
            } else if (useAndroidExternal) {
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
            Lampa.Player.playlist([playItem]);
        }
    }

    function playSource(source, onStatusChange) {
        var modeLabel = getPlayerModeLabel(getPlayerMode());

        if (source.type === 'direct') {
            if (onStatusChange) onStatusChange('Запуск [' + source.title + '] в «' + modeLabel + '»...');
            launchPlayer(source.title, source.url, source.headers);
            return;
        }

        if (source.type === 'custom') {
            var customUrl = getCustomUrl();
            if (!customUrl) {
                Lampa.Noty.show('Своя ссылка не задана. Нажмите «Указать свою ссылку M3U8».');
                if (onStatusChange) onStatusChange('Своя ссылка не настроена');
                return;
            }
            if (onStatusChange) onStatusChange('Запуск своего потока в «' + modeLabel + '»...');
            launchPlayer('Первый канал (свой поток)', customUrl, source.headers);
            return;
        }

        if (source.type === '1tv_api') {
            if (onStatusChange) onStatusChange('Запрос орбиты ' + source.channel + ' на stream.1tv.ru...');
            Lampa.Noty.show('Подключение к 1tv.ru (' + source.channel + ')...');

            resolveOfficialOrbit(
                source,
                function (finalUrl, infoLabel) {
                    if (onStatusChange) onStatusChange('Готово: ' + infoLabel + ' → ' + finalUrl.slice(0, 80));
                    launchPlayer(source.title, finalUrl, source.headers);
                },
                function (errText) {
                    if (onStatusChange) onStatusChange(errText);
                    Lampa.Noty.show(errText);
                }
            );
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
            '.fc-utc4__status { margin-bottom: 1.4em; padding: 0.85em 1.2em; border-radius: 0.6em; background: rgba(255, 255, 255, 0.07); font-size: 0.95em; color: rgba(255, 255, 255, 0.85); word-break: break-all; }' +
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
            if (mskEl) mskEl.text('Москва (UTC+3): ' + msk.shortTime);
        }

        function buildUI() {
            html.empty();

            var tzOffset = getTzOffset();
            var tzSign = tzOffset >= 0 ? '+' : '';
            var defaultSourceId = getSavedSourceId();
            var customUrl = getCustomUrl();
            var playerLabel = getPlayerModeLabel(getPlayerMode());
            var onAppleTv = isAppleTvEnv();

            var hero = $(
                '<div class="fc-utc4__hero">' +
                    '<div class="fc-utc4__brand">' +
                        '<div class="fc-utc4__logo">' + ICON_SVG + '</div>' +
                        '<div>' +
                            '<div class="fc-utc4__title">Первый канал · Орбиты 1tv.ru</div>' +
                            '<div class="fc-utc4__subtitle">' +
                                (onAppleTv ? 'Apple TV (tvOS Universal / Pro) · HLS и DASH · UTC' + tzSign + tzOffset : 'Официальные потоки stream.1tv.ru · UTC' + tzSign + tzOffset) +
                            '</div>' +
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

            statusEl = $(
                '<div class="fc-utc4__status">' +
                (onAppleTv
                    ? 'Apple TV: запуск через «' + playerLabel + '» (поддерживает и HLS, и DASH .mpd).'
                    : 'Выберите официальную орбиту 1tv.ru (+4 HLS, +4 DASH или +1).') +
                '</div>'
            );

            var listTitle = $('<div class="fc-utc4__section-title">Орбиты официального сайта 1tv.ru</div>');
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
                    '1tv_orbit_plus_4_hls': '1tv.ru · Орбита +4 (HLS)',
                    '1tv_orbit_plus_4_dash': '1tv.ru · Орбита +4 (DASH .mpd)',
                    '1tv_orbit_plus_4_direct': '1tv.ru · Орбита +4 (прямой CDN)',
                    '1tv_orbit_plus_1': '1tv.ru · Орбита +1 (МСК+1 = UTC+4)',
                    '1tv_orbit_plus_2': '1tv.ru · Орбита +2 (МСК+2 = UTC+5)',
                    'utc4_saratov_wink': 'Первый канал UTC+4 (HLS · Саратов с VPN РФ)',
                    'utc4_shift_from_plus2': 'Первый канал UTC+4 (HLS · сдвиг -1ч)',
                    '1tv_msk': '1tv.ru · Москва (1tvch · UTC+3)',
                    'custom': 'Свой поток (M3U8 / MPD)'
                },
                default: '1tv_orbit_plus_4_hls'
            },
            field: {
                name: 'Источник по умолчанию',
                description: 'Орбита 1tv.ru или поток UTC+4'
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
                    '0': 'UTC+0',
                    '2': 'UTC+2',
                    '3': 'UTC+3 (Москва)',
                    '4': 'UTC+4 (Грузия / Самара / Саратов / Ереван / Баку)',
                    '5': 'UTC+5 (Екатеринбург)',
                    '6': 'UTC+6 (Омск)',
                    '7': 'UTC+7 (Красноярск / Орбита +4)',
                    '8': 'UTC+8 (Иркутск)',
                    '9': 'UTC+9 (Якутск)',
                    '10': 'UTC+10 (Владивосток)'
                },
                default: '4'
            },
            field: {
                name: 'Часовой пояс часов',
                description: 'Отображаемое время на экране канала'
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
                description: 'Прямой URL потока Первого канала'
            }
        });

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: STORAGE_KEYS.proxy,
                type: 'input',
                values: '',
                default: ''
            },
            field: {
                name: 'CORS-прокси (опционально)',
                description: 'Если 1tv.ru блокирует запрос get_hls_session'
            }
        });

        var playerValues = isAppleTvEnv()
            ? {
                tvos: 'Встроенный tvOS Universal',
                tvospro: 'Встроенный tvOS Pro',
                tvosl: 'Встроенный tvOS Online',
                tvosSelect: 'Внешний',
                vlc: 'VLC',
                infuse: 'Infuse',
                senplayer: 'SenPlayer',
                auto: 'Авто (из настроек Lampa)'
            }
            : {
                ddd: 'DDD Video Player (Android)',
                auto: 'Авто (как в настройках Lampa)',
                inner: 'Встроенный плеер Lampa'
            };

        Lampa.SettingsApi.addParam({
            component: PLUGIN_ID,
            param: {
                name: STORAGE_KEYS.player,
                type: 'select',
                values: playerValues,
                default: getDefaultPlayerMode()
            },
            field: {
                name: 'Плеер для эфира',
                description: isAppleTvEnv()
                    ? 'По умолчанию: Встроенный tvOS Universal (играет HLS и DASH .mpd)'
                    : 'На Android по умолчанию открывается через DDD Video Player'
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
                description: 'Первый канал через Орбиты 1tv.ru (Apple TV tvOS Universal/Pro и Android DDD)',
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
