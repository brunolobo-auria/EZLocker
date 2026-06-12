(function(){
var ASSET_MAP = {"https://atelier-ai.aura.build/": "assets/50cf0ef0e7ba1dcb_file.html", "https://cdn.jsdelivr.net/npm/iconify-icon@2.1.0/dist/iconify-icon.min.js": "assets/758d94838db0cafd_iconify-icon.min.js", "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap": "assets/f32c4a47e91d6996_css2.css", "https://atelier-ai.aura.build/assets/index-CoQqTzcf.css": "assets/5938b9d0ed825c71_index-CoQqTzcf.css", "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap": "assets/4bcb63d746dc1754_css2.css", "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=IBM+Plex+Serif:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@300;400;500;600;700&display=swap": "assets/d12728c695d9fa3b_css2.css", "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;900&family=Instrument+Serif:wght@400;500;600;700&family=Merriweather:wght@300;400;700;900&family=Bricolage+Grotesque:wght@300;400;500;600;700&display=swap": "assets/04e082577ae710a5_css2.css", "https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&family=Work+Sans:wght@300;400;500;600;700;800&display=swap": "assets/c77cac3cc91e6e23_css2.css", "https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&family=Nunito:wght@300;400;500;600;700;800&display=swap": "assets/356caca7d0e9c746_css2.css", "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap": "assets/f03d5177d82d71e3_css2.css", "https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&family=Syne:wght@400;500;600;700;800&family=Urbanist:wght@300;400;500;600;700;800&family=Sora:wght@300;400;500;600;700;800&display=swap": "assets/a77f86371bc389ee_css2.css", "https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Archivo+Black&family=League+Gothic&family=Fredoka:wght@300;400;500;600;700&display=swap": "assets/287afa9f5a5cb953_css2.css", "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Aboreto&family=Gloock&family=Marcellus&family=Cardo:wght@400;700&family=Bodoni+Moda:opsz,wght@6..96,400..900&display=swap": "assets/daa0ec40adc9d9a0_css2.css", "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..800&family=Google+Sans+Flex:wght@400;500;600;700&family=Oswald:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap": "assets/19612a24da94d441_css2.css", "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Fraunces:opsz,wght@9..144,300..900&family=Lora:wght@400;500;600;700&family=GFS+Didot&family=Libre+Baskerville:wght@400;700&display=swap": "assets/66b1e43fa52a5922_css2.css", "https://fonts.googleapis.com/css2?family=Chewy&family=Foldit:wght@400;500;600;700&family=Oi&family=Honk&family=Nabla&display=swap": "assets/c31766c0818ab1ee_css2.css", "https://fonts.googleapis.com/css2?family=PT+Serif:wght@400;700&family=Geist+Mono:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap": "assets/0d39cacf88806a1f_css2.css", "https://atelier-ai.aura.build/assets/index-BSBwsLzr.js": "assets/index-BSBwsLzr.js", "https://rawcdn.githack.com/disposable/disposable-email-domains/master/domains.json": "assets/815853a0dfcd80ae_domains.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_react_projects?select=*&slug=ilike.atelier-ai": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_shared_react_project_by_slug": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_react_projects?select=*&custom_domain=ilike.atelier-ai.aura.build": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_shared_react_project_by_domain": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_react_projects?select=*&custom_domain=ilike.aura.build": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=*&slug=ilike.atelier-ai": "assets/8db2b3b585153a67_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=slug%2Ccreated_at&user_id=eq.66a84ecf-0972-40f3-8a4c-15b11d3aee0a&order=created_at.desc": "assets/170e0f6cd274446e_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/public_author_profiles?select=id%2Cfull_name%2Cavatar_url%2Cbio%2Cslug%2Ccreated_at%2Cviews%2Cis_featured%2Cwebsite%2Clocation%2Cis_pro&id=in.%2866a84ecf-0972-40f3-8a4c-15b11d3aee0a%29": "assets/c4b2d28c34b29dcd_public_author_profiles.json", "https://atelier-ai.aura.build/logo-aura-gray.svg": "assets/23a9f32ff7d46956_logo-aura-gray.svg", "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600&family=Manrope:wght@400;500;600;700;800&family=Newsreader:opsz,wght@6..72,300;6..72,400;6..72,500&display=swap": "assets/cfa83a21b5a6b1d8_css2.css", "https://cdn.tailwindcss.com/3.4.17": "assets/176e894661aa9cdc_3.4.17", "https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2": "assets/c940764593d0fe5d_UcC73FwrK3iLTeHuS_nVMrMxCp50Sj.woff2", "https://unpkg.com/lucide@1.17.0/dist/umd/lucide.min.js": "assets/5e943127343691a9_lucide.min.js", "https://fonts.gstatic.com/s/cormorantgaramond/v21/co3bmX5slCNuHLi8bLeY9MK7whWMhyjYqXtKky2F7g.woff2": "assets/5d618c462b7a5b74_co3bmX5slCNuHLi8bLeY9MK7whWMhy.woff2", "https://fonts.gstatic.com/s/manrope/v20/xn7gYHE41ni1AdIRggexSvfedN4.woff2": "assets/e310b55a7fd9677f_xn7gYHE41ni1AdIRggexSvfedN4.woff2", "https://fonts.gstatic.com/s/newsreader/v26/cY9AfjOCX1hbuyalUrK4397yjIJFJpc.woff2": "assets/01817351be3edfc1_cY9AfjOCX1hbuyalUrK4397yjIJFJp.woff2", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_share_project_context": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://www.google.com/pagead/1p-user-list/17731977471/?random=1781206998205&cv=11&fst=1781204400000&bg=ffffff&guid=ON&async=1&en=gtag.config&gtm=45je66a0v9218448198za200zd9218448198xec&gcd=13l3l3l3l1l1&dma=0&tag_exp=115616985~115938466~115938469~119456239~119456247&u_w=1920&u_h=1080&url=https%3A%2F%2Fatelier-ai.aura.build%2F&rcb=12&frm=1&tiba=ATELIER%20AI&hn=www.googleadservices.com&npa=0&pscdl=noapi&uaa=x86&uab=64&uafvl=Chromium%3B148.0.7778.96%7CHeadlessChrome%3B148.0.7778.96%7CNot%252FA)Brand%3B99.0.0.0&uamb=0&uam=&uap=macOS&uapv=10_15_7&uaw=0&data=event%3Dgtag.config&ept=9&rfmt=3&fmt=3&is_vtc=1&cid=CAQS1AEAEQoqgfuMlbEkejulvV5BlFzNi00j9Mn1woZdGUoXcHDys68VryjqKMOYBVmgCgogycj-XOwsOjJmpNtriAD2M6JWbuFXG5g2Sc1pJvuMUIfJwtLg3_IeBHLZlewk8xsrr-kAPZSAETdt7Qj3kv_ctXenPuA3sl9M-f8UFdSDz2e04xoWL6yJphRTj5awIvi8b30AtstNnhX3wM6GQ-VqBu-JRq-cVj3McWNRdg6QChuA4bKWoxt9zQYDQgPGlusueZJyqnOhb6KI7KxzWc0xt5QjhA&random=1176469292&rmt_tld=0&ipr=y": "assets/ef1955ae757c8b96_file.gif", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=code%2Cprivate%2Cuser_id%2Cshare_source_code&slug=ilike.aurelia-travel": "assets/88b1098587eaf04b_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/f0141fd7-e67a-4967-b6eb-a5ad3dd479e8_320w.png": "assets/b9cd954472701c50_f0141fd7-e67a-4967-b6eb-a5ad3d.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_share_page_content": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/preview-images/atelier-ai.png": "assets/0d4f2f8908dfa434_atelier-ai.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/de7c127b-e2ce-4fbc-af38-233509c064a3_800w.png": "assets/564d091435b67339_de7c127b-e2ce-4fbc-af38-233509.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/545b052a-b0c2-4ec1-aeac-c36a8f948a5d_3840w.png": "assets/f0449762d31b415e_545b052a-b0c2-4ec1-aeac-c36a8f.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/545b052a-b0c2-4ec1-aeac-c36a8f948a5d_320w.png": "assets/71735015fee2d517_545b052a-b0c2-4ec1-aeac-c36a8f.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=code%2Cprivate%2Cuser_id%2Cshare_source_code&slug=ilike.echelon": "assets/a065a1e884baebaa_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/aaa4a07b-8f7b-407d-83bb-124126fea659_320w.png": "assets/f82a7de211887660_aaa4a07b-8f7b-407d-83bb-124126.png", "https://unpkg.com/lucide@latest": "assets/5e943127343691a9_lucide.min.js", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/generated-videos/66a84ecf-0972-40f3-8a4c-15b11d3aee0a/1779500363762-9c8dfe0b-f52e-462c-ab07-46cb6e1859e9.mp4": "assets/6077968255d59eb4_1779500363762-9c8dfe0b-f52e-46.mp4", "https://cdn.tailwindcss.com": "assets/176e894661aa9cdc_3.4.17", "https://atelier-ai.aura.build/assets/base-80a1f760-BMANdjq3.js": "assets/base-80a1f760-BMANdjq3.js", "https://atelier-ai.aura.build/assets/index-599aeaf7-DyMl5Y2K.js": "assets/index-599aeaf7-DyMl5Y2K.js", "https://atelier-ai.aura.build/assets/App.js": "assets/App.js", "https://atelier-ai.aura.build/assets/consoleHook-59e792cb-BH_unekZ.js": "assets/consoleHook-59e792cb-BH_unekZ.js", "https://atelier-ai.aura.build/assets/productionTransform-B69cSEas.js": "assets/productionTransform-B69cSEas.js", "https://atelier-ai.aura.build/assets/DesignSystemPromptPopoverContent-BZ46zww3.js": "assets/DesignSystemPromptPopoverContent-BZ46zww3.js", "https://atelier-ai.aura.build/assets/jszip.min-B-HHDaxS.js": "assets/jszip.min-B-HHDaxS.js", "https://atelier-ai.aura.build/assets/index-YV0NrjQ3.js": "assets/index-YV0NrjQ3.js", "https://atelier-ai.aura.build/assets/index-DMAnJNTf.js": "assets/index-DMAnJNTf.js"};
// Pre-populate path+query keys: when opened via file://, JS
// resolves '/foo.js' against file://… so we lose the original
// origin. Indexing by pathname+search lets the lookup succeed.
var _add = {};
for (var _k in ASSET_MAP) {
  try { var _u = new URL(_k); _add[_u.pathname + _u.search] = ASSET_MAP[_k]; }
  catch(e){}
}
for (var _k in _add) if (!ASSET_MAP[_k]) ASSET_MAP[_k] = _add[_k];
function resolveLocal(u){
  if (!u || typeof u !== 'string') return null;
  if (u.indexOf('data:') === 0 || u.indexOf('blob:') === 0) return null;
  if (ASSET_MAP[u]) return ASSET_MAP[u];
  try {
    var url = new URL(u, location.href);
    var pq = url.pathname + url.search;
    if (ASSET_MAP[pq]) return ASSET_MAP[pq];
    // The snapshot may be opened from a subdirectory, while
    // ASSET_MAP paths are origin-rooted. Retry with the
    // document's own directory prefix stripped off.
    var dir = location.pathname.replace(/[^/]*$/, '');
    if (dir.length > 1 && pq.indexOf(dir) === 0) {
      var rel = pq.slice(dir.length - 1);
      if (ASSET_MAP[rel]) return ASSET_MAP[rel];
    }
    // Next.js image optimization wrapper — peel the inner CDN URL
    if (/_next\/image$/.test(url.pathname)) {
      var t = url.searchParams.get('url');
      if (t) {
        var dec = decodeURIComponent(t);
        if (ASSET_MAP[dec]) return ASSET_MAP[dec];
        var bare = dec.split('?')[0];
        for (var k in ASSET_MAP) {
          if (k.split('?')[0] === bare) return ASSET_MAP[k];
        }
      }
    }
  } catch(e){}
  return null;
}
function rewriteSrcset(s){
  if (!s || typeof s !== 'string') return s;
  return s.split(',').map(function(it){
    var p = it.trim().split(/\s+/);
    var loc = resolveLocal(p[0]);
    if (loc) p[0] = loc;
    return p.join(' ');
  }).join(', ');
}
// Patch property setters: el.src = '...' / el.href = '...'
// IMPORTANT: skip rewrite when the element has crossOrigin set.
// WebGL textures (UnicornStudio, Three.js, etc.) are loaded via
//   img.crossOrigin = 'anonymous'; img.src = 'https://cdn/...'
// and consumed via gl.texImage2D. file:// resources have no CORS
// headers, so rewriting to local makes WebGL reject the texture
// (Access blocked by CORS policy → black/missing 3D scene).
// Better to keep the original URL: works online, fails offline,
// matches non-patched behaviour.
function patchSetter(klass, prop, transform){
  if (!klass || !klass.prototype) return;
  var desc = Object.getOwnPropertyDescriptor(klass.prototype, prop);
  if (!desc || !desc.set) return;
  Object.defineProperty(klass.prototype, prop, {
    configurable: true,
    get: desc.get,
    set: function(v){
      try {
        if (transform === 'srcset') {
          v = rewriteSrcset(v);
        } else {
          // Captured runtime resource (UnicornStudio texture,
          // etc.) → serve as a data: URI. data: never CORS-
          // taints a WebGL canvas, unlike a file:// texture,
          // so gl.texImage2D still accepts it offline.
          var du = window.__offlineDataUri && window.__offlineDataUri(v);
          if (du) { v = du; }
          else if (!this.crossOrigin) {
            var loc = resolveLocal(v); if (loc) v = loc;
          }
        }
      } catch(e){}
      desc.set.call(this, v);
    }
  });
}
patchSetter(window.HTMLScriptElement, 'src');
patchSetter(window.HTMLLinkElement, 'href');
patchSetter(window.HTMLImageElement, 'src');
patchSetter(window.HTMLImageElement, 'srcset', 'srcset');
patchSetter(window.HTMLSourceElement, 'src');
patchSetter(window.HTMLSourceElement, 'srcset', 'srcset');
patchSetter(window.HTMLMediaElement, 'src');
patchSetter(window.HTMLIFrameElement, 'src');
// Patch setAttribute too — some libs use it instead of property set
var _setAttr = Element.prototype.setAttribute;
Element.prototype.setAttribute = function(name, value){
  try {
    if (typeof value === 'string') {
      if (name === 'src' || name === 'href') {
        var du = window.__offlineDataUri && window.__offlineDataUri(value);
        if (du) { value = du; }
        else if (!this.crossOrigin) {
          var loc = resolveLocal(value); if (loc) value = loc;
        }
      } else if (name === 'srcset' && !this.crossOrigin) {
        value = rewriteSrcset(value);
      }
    }
  } catch(e){}
  return _setAttr.call(this, name, value);
};
// Expose for the late-init script in body
window.__resolveLocal = resolveLocal;
window.__rewriteSrcset = rewriteSrcset;
})();
(function () {
  if (window.__AURA_SUPABASE_FIREWALL__) return;
  window.__AURA_SUPABASE_FIREWALL__ = true;

  var SUPABASE_HOST = "hoirqrkdgbmvpwutwuwj.supabase.co";
  var BLOCKED_KEY_PATTERNS = [
    /^sb-[a-z0-9-]+-auth-token$/i,
    /^supabase\.auth\.token$/i
  ];

  function isBlockedStorageKey(key) {
    if (typeof key !== "string") return false;
    for (var i = 0; i < BLOCKED_KEY_PATTERNS.length; i++) {
      if (BLOCKED_KEY_PATTERNS[i].test(key)) return true;
    }
    return false;
  }

  function toAbsoluteUrl(input) {
    try {
      return new URL(input, window.location.href);
    } catch {
      return null;
    }
  }

  function isSupabaseDestination(input) {
    var parsed = toAbsoluteUrl(input);
    if (!parsed) return false;
    if (SUPABASE_HOST && parsed.host === SUPABASE_HOST) return true;
    return parsed.host.endsWith(".supabase.co");
  }

  function pathLooksSensitive(input) {
    var parsed = toAbsoluteUrl(input);
    if (!parsed) return false;
    return /^\/(auth|rest|functions)\/v1\//.test(parsed.pathname || "");
  }

  function headersContainAuth(headersLike) {
    if (!headersLike) return false;

    try {
      if (typeof Headers !== "undefined" && headersLike instanceof Headers) {
        return !!(headersLike.get("authorization") || headersLike.get("apikey"));
      }
    } catch {}

    if (Array.isArray(headersLike)) {
      for (var i = 0; i < headersLike.length; i++) {
        var pair = headersLike[i] || [];
        var name = String(pair[0] || "").toLowerCase();
        if (name === "authorization" || name === "apikey") return true;
      }
      return false;
    }

    if (typeof headersLike === "object") {
      var keys = Object.keys(headersLike);
      for (var j = 0; j < keys.length; j++) {
        var k = keys[j].toLowerCase();
        if (k === "authorization" || k === "apikey") return true;
      }
    }
    return false;
  }

  function requestLooksSensitive(input, init, extraHeaders) {
    var url = "";
    try {
      if (typeof input === "string") {
        url = input;
      } else if (input && typeof input.url === "string") {
        url = input.url;
      }
    } catch {}

    var headers =
      (init && init.headers) ||
      (input && input.headers) ||
      extraHeaders ||
      null;
    var hasAuthHeaders = headersContainAuth(headers);
    if (hasAuthHeaders) return true;

    if (!url) return false;
    if (isSupabaseDestination(url) && pathLooksSensitive(url)) return true;
    return false;
  }

  function patchStorage(storage, storageName) {
    if (!storage) return;
    var proto = Object.getPrototypeOf(storage);
    if (!proto || proto.__auraSupabaseFirewallPatched) return;

    var rawGetItem = proto.getItem;
    var rawSetItem = proto.setItem;
    var rawRemoveItem = proto.removeItem;
    var rawClear = proto.clear;
    var rawKey = proto.key;
    var rawLengthDescriptor = Object.getOwnPropertyDescriptor(proto, "length");
    var rawLengthGet = rawLengthDescriptor && rawLengthDescriptor.get;

    function getRawLength(instance) {
      try {
        if (rawLengthGet) return Number(rawLengthGet.call(instance) || 0);
      } catch {}
      try {
        return Number(instance.length || 0);
      } catch {}
      return 0;
    }

    function getVisibleKeys(instance) {
      var visible = [];
      var total = getRawLength(instance);
      for (var i = 0; i < total; i++) {
        var currentKey = rawKey.call(instance, i);
        if (currentKey && !isBlockedStorageKey(currentKey)) {
          visible.push(currentKey);
        }
      }
      return visible;
    }

    function maskBlockedKeyProperty(instance, keyName) {
      if (!keyName || !isBlockedStorageKey(keyName)) return;
      try {
        Object.defineProperty(instance, keyName, {
          configurable: true,
          enumerable: false,
          get: function () {
            return null;
          },
          set: function () {
            return true;
          }
        });
      } catch {}
    }

    function syncBlockedKeyProperties(instance) {
      var total = getRawLength(instance);
      for (var i = 0; i < total; i++) {
        var k = rawKey.call(instance, i);
        if (k) maskBlockedKeyProperty(instance, k);
      }
    }

    proto.getItem = function (key) {
      syncBlockedKeyProperties(this);
      if (isBlockedStorageKey(String(key))) return null;
      return rawGetItem.call(this, key);
    };

    proto.setItem = function (key, value) {
      if (isBlockedStorageKey(String(key))) return;
      return rawSetItem.call(this, key, value);
    };

    proto.removeItem = function (key) {
      if (isBlockedStorageKey(String(key))) return;
      return rawRemoveItem.call(this, key);
    };

    proto.clear = function () {
      if (typeof rawClear !== "function") return;

      // Preserve blocked keys across clear() to prevent auth token/session wipe.
      var preservedBlockedEntries = [];
      var total = getRawLength(this);
      for (var i = 0; i < total; i++) {
        var blockedKey = rawKey.call(this, i);
        if (blockedKey && isBlockedStorageKey(blockedKey)) {
          preservedBlockedEntries.push([
            blockedKey,
            rawGetItem.call(this, blockedKey),
          ]);
        }
      }

      rawClear.call(this);

      for (var j = 0; j < preservedBlockedEntries.length; j++) {
        var entry = preservedBlockedEntries[j];
        var key = entry[0];
        var value = entry[1];
        if (typeof key === "string" && typeof value === "string") {
          rawSetItem.call(this, key, value);
        }
      }

      syncBlockedKeyProperties(this);
    };

    proto.key = function (index) {
      syncBlockedKeyProperties(this);
      var visible = getVisibleKeys(this);
      return visible[index] || null;
    };

    try {
      Object.defineProperty(proto, "length", {
        configurable: true,
        enumerable: false,
        get: function () {
          syncBlockedKeyProperties(this);
          return getVisibleKeys(this).length;
        }
      });
    } catch {}

    var proxyStorage = null;
    try {
      proxyStorage = new Proxy(storage, {
        get: function (target, prop) {
          if (typeof prop === "string" && isBlockedStorageKey(prop)) return null;
          if (prop === "length") return getVisibleKeys(target).length;
          if (prop === "key") {
            return function (index) {
              var visible = getVisibleKeys(target);
              return visible[index] || null;
            };
          }
          if (prop === "clear") {
            return function () {
              if (typeof rawClear !== "function") return;

              var preservedBlockedEntries = [];
              var total = getRawLength(target);
              for (var i = 0; i < total; i++) {
                var blockedKey = rawKey.call(target, i);
                if (blockedKey && isBlockedStorageKey(blockedKey)) {
                  preservedBlockedEntries.push([
                    blockedKey,
                    rawGetItem.call(target, blockedKey),
                  ]);
                }
              }

              rawClear.call(target);

              for (var j = 0; j < preservedBlockedEntries.length; j++) {
                var entry = preservedBlockedEntries[j];
                var key = entry[0];
                var value = entry[1];
                if (typeof key === "string" && typeof value === "string") {
                  rawSetItem.call(target, key, value);
                }
              }

              syncBlockedKeyProperties(target);
            };
          }

          var value = target[prop];
          if (typeof value === "function") return value.bind(target);
          return value;
        },
        set: function (target, prop, value) {
          if (typeof prop === "string" && isBlockedStorageKey(prop)) return true;
          target[prop] = value;
          return true;
        },
        has: function (target, prop) {
          if (typeof prop === "string" && isBlockedStorageKey(prop)) return false;
          return prop in target;
        },
        deleteProperty: function (target, prop) {
          if (typeof prop === "string" && isBlockedStorageKey(prop)) return true;
          try {
            delete target[prop];
          } catch {}
          return true;
        },
        ownKeys: function (target) {
          return getVisibleKeys(target);
        },
        getOwnPropertyDescriptor: function (target, prop) {
          if (typeof prop === "string" && isBlockedStorageKey(prop)) {
            return undefined;
          }
          if (prop === "length") {
            return {
              configurable: true,
              enumerable: false,
              value: getVisibleKeys(target).length,
              writable: false
            };
          }
          return Object.getOwnPropertyDescriptor(target, prop);
        }
      });
    } catch {}

    try {
      if (proxyStorage) {
        Object.defineProperty(window, storageName, {
          configurable: true,
          enumerable: true,
          get: function () {
            return proxyStorage;
          }
        });
      }
    } catch {}

    syncBlockedKeyProperties(storage);
    proto.__auraSupabaseFirewallPatched = true;
  }

  function patchCookieAccess() {
    try {
      var cookieDescriptor = Object.getOwnPropertyDescriptor(Document.prototype, "cookie");
      if (!cookieDescriptor || !cookieDescriptor.configurable) return;

      Object.defineProperty(document, "cookie", {
        configurable: true,
        enumerable: false,
        get: function () {
          return "";
        },
        set: function () {
          return true;
        }
      });
    } catch {}
  }

  function patchFetch() {
    if (typeof window.fetch !== "function") return;
    var rawFetch = window.fetch.bind(window);
    window.fetch = function (input, init) {
      if (requestLooksSensitive(input, init, null)) {
        return Promise.reject(new Error("Blocked by Aura security policy"));
      }
      return rawFetch(input, init);
    };
  }

  function patchXHR() {
    if (typeof XMLHttpRequest === "undefined") return;
    var rawOpen = XMLHttpRequest.prototype.open;
    var rawSetHeader = XMLHttpRequest.prototype.setRequestHeader;
    var rawSend = XMLHttpRequest.prototype.send;

    XMLHttpRequest.prototype.open = function (method, url) {
      this.__auraRequestUrl = String(url || "");
      this.__auraHeaders = {};
      return rawOpen.apply(this, arguments);
    };

    XMLHttpRequest.prototype.setRequestHeader = function (name, value) {
      if (!this.__auraHeaders) this.__auraHeaders = {};
      this.__auraHeaders[String(name || "").toLowerCase()] = String(value || "");
      return rawSetHeader.apply(this, arguments);
    };

    XMLHttpRequest.prototype.send = function () {
      if (requestLooksSensitive(this.__auraRequestUrl || "", null, this.__auraHeaders || null)) {
        throw new Error("Blocked by Aura security policy");
      }
      return rawSend.apply(this, arguments);
    };
  }

  function patchBeacon() {
    if (typeof navigator.sendBeacon !== "function") return;
    var rawBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = function (url, data) {
      if (requestLooksSensitive(url, null, null)) return false;
      return rawBeacon(url, data);
    };
  }

  function patchWebSocket() {
    if (typeof WebSocket === "undefined") return;
    var RawWebSocket = WebSocket;
    window.WebSocket = function (url, protocols) {
      if (requestLooksSensitive(String(url || ""), null, null)) {
        throw new Error("Blocked by Aura security policy");
      }
      return new RawWebSocket(url, protocols);
    };
    window.WebSocket.prototype = RawWebSocket.prototype;
  }

  patchStorage(window.localStorage, "localStorage");
  patchStorage(window.sessionStorage, "sessionStorage");
  patchCookieAccess();
  patchFetch();
  patchXHR();
  patchBeacon();
  patchWebSocket();
})();

window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-2M6V79H761');


      lucide.createIcons({
        attrs: {
          "stroke-width": 1.6
        }
      });
    

        document.querySelectorAll("[data-slider]").forEach((slider) => {
          const before = slider.querySelector("[data-before]");
          const line = slider.querySelector("[data-line]");
          const handle = slider.querySelector("[data-handle]");

          let isDragging = false;

          const setPosition = (clientX) => {
            const rect = slider.getBoundingClientRect();
            const x = Math.min(Math.max(clientX - rect.left, 0), rect.width);
            const percent = (x / rect.width) * 100;

            before.style.clipPath = `inset(0 ${100 - percent}% 0 0)`;
      line.style.left = `${percent}%`;
      handle.style.left = `${percent}%`;
          };

          const startDragging = (event) => {
            isDragging = true;
            const clientX = event.touches ? event.touches[0].clientX : event.clientX;
            setPosition(clientX);
          };

          const drag = (event) => {
            if (!isDragging) return;
            const clientX = event.touches ? event.touches[0].clientX : event.clientX;
            setPosition(clientX);
          };

          const stopDragging = () => {
            isDragging = false;
          };

          slider.addEventListener("mousedown", startDragging);
          slider.addEventListener("touchstart", startDragging, { passive: true });

          window.addEventListener("mousemove", drag);
          window.addEventListener("touchmove", drag, { passive: true });

          window.addEventListener("mouseup", stopDragging);
          window.addEventListener("touchend", stopDragging);
        });
    

      (function() {
        function initAnimations() {
          const observer = new IntersectionObserver((entries, obs) => {
            entries.forEach(entry => {
              if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                obs.unobserve(entry.target);
              }
            });
          }, { threshold: 0.1 });
          document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
        }
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', initAnimations);
        } else {
          initAnimations();
        }
      })();
    

(function () {
  function playVideo(video) {
    var promise = video.play();
    if (promise && typeof promise.catch === "function") {
      promise.catch(function () {});
    }
  }

  function setupVideo(video) {
    if (video.__auraVideoReady === true) return;
    video.__auraVideoReady = true;
    video.removeAttribute("data-aura-video-ready");
    video.removeAttribute("data-aura-video-played");
    video.muted = true;
    video.playsInline = true;

    var preset = video.dataset.auraVideoPreset || "loop-in-view";
    if (preset === "hover") {
      video.addEventListener("mouseenter", function () {
        playVideo(video);
      });
      video.addEventListener("mouseleave", function () {
        video.pause();
        video.currentTime = 0;
      });
      return;
    }

    if (!("IntersectionObserver" in window)) {
      playVideo(video);
      return;
    }

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (preset === "play-once" && video.__auraVideoPlayed === true) {
            return;
          }
          playVideo(video);
        } else {
          video.pause();
        }
      });
    }, { threshold: 0.35 });

    if (preset === "play-once") {
      video.addEventListener("ended", function () {
        video.__auraVideoPlayed = true;
      }, { once: true });
    }

    observer.observe(video);
  }

  function setupVideos() {
    document
      .querySelectorAll("video[data-aura-video-preset]")
      .forEach(setupVideo);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupVideos);
  } else {
    setupVideos();
  }
})();
!function(){var f=["https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/917d6f93-fb36-439a-8c48-884b67b35381_1600w.jpg","https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4734259a-bad7-422f-981e-ce01e79184f2_1600w.jpg","https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/c543a9e1-f226-4ced-80b0-feb8445a75b9_1600w.jpg","https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5bab247f-35d9-400d-a82b-fd87cfe913d2_1600w.webp","https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/30104e3c-5eea-4b93-93e9-5313698a7156_1600w.webp"],h=new Set;function g(s){for(var x=0,i=0;i<s.length;i++)x=(x<<5)-x+s.charCodeAt(i)|0;return f[Math.abs(x)%f.length]}function r(t){var s=t.src;if(s&&!h.has(s)){h.add(s);t.src=g(s)}}window.addEventListener("error",function(e){var t=e.target;if(t&&t.tagName==="IMG")r(t)},!0);function c(){document.querySelectorAll("img").forEach(function(i){if(i.complete&&!i.naturalWidth&&i.src)r(i)})}if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",c);else c()}()
(function(){
var IS_CSR = false;
var resolveLocal = window.__resolveLocal || function(){return null;};
var rewriteSrcset = window.__rewriteSrcset || function(s){return s;};
function fixImg(el){
  if (!el || el.tagName !== 'IMG') return;
  var src = el.getAttribute('src');
  var loc = resolveLocal(src);
  if (loc && src !== loc) el.setAttribute('src', loc);
  var ss = el.getAttribute('srcset');
  if (ss) {
    var nss = rewriteSrcset(ss);
    if (nss !== ss) el.setAttribute('srcset', nss);
  }
}
function fixAll(){ document.querySelectorAll('img').forEach(fixImg); }
function hasSlideOffset(t){
  // True if a transform indicates a 'parked off-screen' starting
  // state: translation in px (>= 30) or % (>= 5), or a matrix
  // with non-zero translation. Returns false for crossfade-only
  // companions like scale(0.9) or pure centering translateX(-50%).
  if (!t || t === 'none') return false;
  // matrix(a,b,c,d,tx,ty) — parse tx/ty; matrix3d & friends → assume slide.
  var matMatch = t.match(/matrix\(([^)]+)\)/);
  if (matMatch) {
    var parts = matMatch[1].split(',').map(function(x){return parseFloat(x.trim());});
    if (parts.length === 6) {
      if (Math.abs(parts[4]) >= 30 || Math.abs(parts[5]) >= 30) return true;
    } else { return true; }
  }
  if (/matrix3d/i.test(t)) return true;
  var px = t.match(/(-?\d+\.?\d*)px/g) || [];
  for (var i = 0; i < px.length; i++) {
    if (Math.abs(parseFloat(px[i])) >= 30) return true;
  }
  var pct = t.match(/(-?\d+\.?\d*)%/g) || [];
  for (var j = 0; j < pct.length; j++) {
    if (Math.abs(parseFloat(pct[j])) >= 5) return true;
  }
  return false;
}
function isHiddenStart(s){
  // True if the element's inline style is parked at a 'before'
  // animation state. opacity:0 alone is ambiguous (could be a
  // crossfade companion); pair it with a slide transform OR an
  // explicit visibility:hidden (GSAP/SplitType signature) to be
  // confident it's a scroll-reveal waiting to fire.
  if (s.opacity !== '0' && s.visibility !== 'hidden') return false;
  if (s.visibility === 'hidden') return true;
  return hasSlideOffset(s.transform) || hasSlideOffset(s.translate);
}
function revealEl(el){
  var s = el.style;
  s.opacity = '1';
  if (s.visibility === 'hidden') s.visibility = 'visible';
  if (s.transform) s.transform = 'none';
  if (s.translate) s.translate = 'none';
  if (s.rotate)    s.rotate = 'none';
  if (s.scale)     s.scale = 'none';
  if (s.pointerEvents === 'none') s.pointerEvents = '';
}
function snapReveal(){
  // Safety net: any 'before-state' element still hidden gets
  // forced visible. Used as a deadline pass for non-CSR mode
  // (after GSAP/etc had a chance to play) and as a final guard.
  // Skip pinned-chain elements — same reason as findScrollAnchor.
  var n = 0;
  document.querySelectorAll('[style]').forEach(function(el){
    if (!isHiddenStart(el.style)) return;
    if (isInsideFixed(el)) return;
    revealEl(el); n++;
  });
  if (window.console && n) console.log('[offline-fix] snap-revealed', n);
}
function isInsideFixed(el){
  var p = el;
  while (p && p !== document.documentElement) {
    if (getComputedStyle(p).position === 'fixed') return true;
    p = p.parentElement;
  }
  return false;
}
function findScrollAnchor(el){
  // Pinned-narrative sections (one position:fixed ancestor wrapping
  // many sequenced headings the live JS reveals one-by-one across
  // scroll progress) can't be orchestrated offline — revealing all
  // of them at once produces an overlapping mess. Skip them: leave
  // the parked state intact, matching the live site at scroll=0.
  // For sticky chains, observe the sticky container itself (fires
  // when the user has scrolled past its stuck threshold).
  if (isInsideFixed(el)) return null;
  var p = el;
  while (p && p !== document.documentElement) {
    if (getComputedStyle(p).position === 'sticky') return p;
    p = p.parentElement;
  }
  return el;
}
function progressiveReveal(){
  // CSR mode: scripts stripped → no GSAP/IO is going to fire.
  // Mimic a scroll-driven reveal: each parked element gets a
  // CSS transition + IntersectionObserver. As it enters viewport
  // we transition to the 'after' state, with a small stagger by
  // document order so SplitType chars still feel letter-by-letter.
  var targets = [];
  document.querySelectorAll('[style]').forEach(function(el){
    if (isHiddenStart(el.style)) targets.push(el);
  });
  if (!targets.length) return;
  var EASE = 'cubic-bezier(.16,1,.3,1)';
  targets.forEach(function(el){
    el.style.transition =
      'opacity .6s ' + EASE + ', transform .6s ' + EASE + ', ' +
      'translate .6s ' + EASE + ', scale .6s ' + EASE + ', ' +
      'visibility 0s linear';
  });
  if (typeof IntersectionObserver === 'undefined') {
    targets.forEach(revealEl);
    return;
  }
  // Group targets by their scroll anchor. Anchors in sticky
  // sections share one observation point — when that anchor
  // intersects, we reveal all its parked descendants.
  // Targets with null anchor (inside position:fixed) are skipped.
  var groups = new Map();
  targets.forEach(function(el){
    var anchor = findScrollAnchor(el);
    if (!anchor) return;
    if (!groups.has(anchor)) groups.set(anchor, []);
    groups.get(anchor).push(el);
  });
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (!entry.isIntersecting) return;
      var children = groups.get(entry.target) || [entry.target];
      children.sort(function(a, b){
        var pos = a.compareDocumentPosition(b);
        return (pos & Node.DOCUMENT_POSITION_FOLLOWING) ? -1 : 1;
      });
      children.forEach(function(child, i){
        var delay = Math.min(i * 18, 700);
        setTimeout(function(){ revealEl(child); }, delay);
      });
      io.unobserve(entry.target);
    });
  }, { threshold: 0.05, rootMargin: '0px 0px -8% 0px' });
  groups.forEach(function(_, anchor){ io.observe(anchor); });
  // Deadline guard: anything that never intersects still gets revealed.
  setTimeout(snapReveal, 8000);
}
function initUnicornStudio(){
  // Captured page already has the loaded UMD script + the inline
  // loader that says `if(!window.UnicornStudio)…`. The loader bails
  // because UnicornStudio is already defined, so init() never runs.
  if (window.UnicornStudio && typeof window.UnicornStudio.init === 'function'
      && !window.UnicornStudio.isInitialized) {
    try { window.UnicornStudio.init(); window.UnicornStudio.isInitialized = true; }
    catch(e){ if(window.console) console.warn('[offline-fix] UnicornStudio init failed:', e); }
  }
}
// Initial img sweep + observer for hydration-time updates
fixAll();
var obs = new MutationObserver(function(muts){
  for (var i = 0; i < muts.length; i++) {
    var m = muts[i];
    if (m.type === 'attributes' && m.target.tagName === 'IMG') fixImg(m.target);
    for (var j = 0; j < m.addedNodes.length; j++) {
      var n = m.addedNodes[j];
      if (n && n.nodeType === 1) {
        if (n.tagName === 'IMG') fixImg(n);
        if (n.querySelectorAll) n.querySelectorAll('img').forEach(fixImg);
      }
    }
  }
});
obs.observe(document, {childList:true, subtree:true,
  attributes:true, attributeFilter:['src','srcset']});
setTimeout(fixAll, 1000);
setTimeout(fixAll, 3000);
var go = function(){
  // CSR: scripts stripped, so 'before-state' elements stay parked
  // forever unless we do something. Use IntersectionObserver to
  // reveal them progressively as the user scrolls — preserves the
  // scroll-triggered animation feel for SplitType chars, etc.
  // Non-CSR: GSAP/Framer may still play; let them, then catch any
  // leftovers with a snap pass at 5 s.
  if (IS_CSR) progressiveReveal();
  else setTimeout(snapReveal, 5000);
  initUnicornStudio();
  setTimeout(initUnicornStudio, 500);
  setTimeout(initUnicornStudio, 2000);
};
if (document.readyState === 'complete') go();
else window.addEventListener('load', go);
})();
