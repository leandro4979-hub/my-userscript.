// ==UserScript==
// @name         YouTube Ultimate Ad Hunter (Auto-Updating Filters)
// @namespace    https://github.com/leandro4979-hub
// @match        *://*.youtube.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @connect      raw.githubusercontent.com
// @run-at       document-start
// @version      2.0.0
// @description  Auto-updating ad blocker + SponsorBlock + command console.
// ==/UserScript==

(function() {
    'use strict';

    // ========== 1. FETCH LATEST AD BLOCK RULES ==========
    let adSelectors = [];
    let blockedCount = 0;

    function fetchAdFilters() {
        GM_xmlhttpRequest({
            method: 'GET',
            url: 'https://raw.githubusercontent.com/AdguardTeam/AdguardFilters/master/BaseFilter/sections/youtube.txt',
            onload: function(resp) {
                const text = resp.responseText;
                const matches = text.match(/youtube\.com##(.+)/g);
                if (matches) {
                    adSelectors = matches.map(line => line.replace('youtube.com##', '').trim());
                    console.log(`[AdHunter] Loaded ${adSelectors.length} selectors`);
                } else {
                    adSelectors = [
                        '.video-ads', '.ytp-ad-module', '.ytp-ad-player-overlay',
                        '.ytd-display-ad-renderer', '#masthead-ad', 'ytd-ad-slot-renderer'
                    ];
                }
                GM_setValue('adSelectors', JSON.stringify(adSelectors));
            },
            onerror: function() {
                const stored = GM_getValue('adSelectors');
                if (stored) adSelectors = JSON.parse(stored);
            }
        });
    }

    fetchAdFilters();
    setInterval(fetchAdFilters, 86400000);

    // ========== 2. AGGRESSIVE AD REMOVER ==========
    function killAds() {
        if (!adSelectors.length) return;
        let removed = 0;
        for (const sel of adSelectors) {
            document.querySelectorAll(sel).forEach(ad => {
                if (ad && ad.remove) {
                    ad.remove();
                    removed++;
                }
            });
        }
        if (removed) {
            blockedCount += removed;
            updateBlockCounter();
        }

        const skip = document.querySelector('.ytp-ad-skip-button-modern, .ytp-ad-skip-button');
        if (skip && skip.style.display !== 'none') skip.click();

        const video = document.querySelector('video');
        if (video && document.querySelector('.ytp-ad-player-overlay')) {
            if (video.duration && video.currentTime < video.duration - 0.5) {
                video.currentTime = video.duration - 0.1;
            }
        }
    }

    // ========== 3. COUNTER PANEL ==========
    let counterDiv = null;
    function updateBlockCounter() {
        if (!counterDiv) {
            counterDiv = document.createElement('div');
            counterDiv.id = 'yt-ad-counter';
            counterDiv.style.cssText = `
                position: fixed; bottom: 10px; right: 10px;
                background: #000000aa; color: #0f0; font-size: 12px;
                padding: 4px 8px; border-radius: 20px; z-index: 999999;
                font-family: monospace; backdrop-filter: blur(4px);
                pointer-events: none;
            `;
            document.body.appendChild(counterDiv);
        }
        counterDiv.textContent = `🚫 ${blockedCount} ads blocked`;
    }

    // ========== 4. SPONSORBLOCK ==========
    async function skipSponsor() {
        const videoId = new URLSearchParams(location.search).get('v');
        if (!videoId) return;
        try {
            const res = await fetch(`https://sponsor.ajay.app/api/skipSegments?videoID=${videoId}&categories=["sponsor"]`);
            const data = await res.json();
            if (data.length && data[0].segments.length) {
                const seg = data[0].segments[0];
                const video = document.querySelector('video');
                if (video) {
                    video.addEventListener('timeupdate', () => {
                        if (video.currentTime >= seg.segment[0] && video.currentTime < seg.segment[1]) {
                            video.currentTime = seg.segment[1];
                            console.log('[SponsorBlock] Skipped sponsor');
                        }
                    });
                }
            }
        } catch(e) {}
    }

    // ========== 5. INIT ==========
    function init() {
        setInterval(killAds, 500);
        new MutationObserver(killAds).observe(document.body, { childList: true, subtree: true });
        if (window.location.pathname === '/watch') {
            setTimeout(skipSponsor, 2000);
        }
        updateBlockCounter();
        console.log('[AdHunter] Active – using remote filters');
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();