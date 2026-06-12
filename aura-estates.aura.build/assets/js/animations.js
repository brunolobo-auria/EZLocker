(function(){
var ASSET_MAP = {"https://aura-estates.aura.build/": "assets/b0c378f5623b4ff8_file.html", "https://cdn.jsdelivr.net/npm/iconify-icon@2.1.0/dist/iconify-icon.min.js": "assets/758d94838db0cafd_iconify-icon.min.js", "https://aura-estates.aura.build/assets/index-CoQqTzcf.css": "assets/5938b9d0ed825c71_index-CoQqTzcf.css", "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap": "assets/f32c4a47e91d6996_css2.css", "https://fonts.googleapis.com/css2?family=Geist:wght@300;400;500;600;700&display=swap": "assets/4bcb63d746dc1754_css2.css", "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Roboto:wght@300;400;500;600;700&family=Montserrat:wght@300;400;500;600;700&family=Poppins:wght@300;400;500;600;700&display=swap": "assets/f03d5177d82d71e3_css2.css", "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700;900&family=Instrument+Serif:wght@400;500;600;700&family=Merriweather:wght@300;400;700;900&family=Bricolage+Grotesque:wght@300;400;500;600;700&display=swap": "assets/04e082577ae710a5_css2.css", "https://fonts.googleapis.com/css2?family=Manrope:wght@300;400;500;600;700;800&family=Space+Grotesk:wght@300;400;500;600;700&family=Work+Sans:wght@300;400;500;600;700;800&display=swap": "assets/c77cac3cc91e6e23_css2.css", "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@300;400;500;600;700;800&family=IBM+Plex+Serif:wght@300;400;500;600;700&family=IBM+Plex+Mono:wght@300;400;500;600;700&display=swap": "assets/d12728c695d9fa3b_css2.css", "https://fonts.googleapis.com/css2?family=PT+Serif:wght@400;700&family=Geist+Mono:wght@300;400;500;600;700&family=Space+Mono:wght@400;700&display=swap": "assets/0d39cacf88806a1f_css2.css", "https://fonts.googleapis.com/css2?family=Quicksand:wght@300;400;500;600;700&family=Nunito:wght@300;400;500;600;700;800&display=swap": "assets/356caca7d0e9c746_css2.css", "https://fonts.googleapis.com/css2?family=Anton&family=Bebas+Neue&family=Archivo+Black&family=League+Gothic&family=Fredoka:wght@300;400;500;600;700&display=swap": "assets/287afa9f5a5cb953_css2.css", "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500;600;700&family=Aboreto&family=Gloock&family=Marcellus&family=Cardo:wght@400;700&family=Bodoni+Moda:opsz,wght@6..96,400..900&display=swap": "assets/daa0ec40adc9d9a0_css2.css", "https://fonts.googleapis.com/css2?family=Google+Sans:wght@400;500;600;700&family=Syne:wght@400;500;600;700;800&family=Urbanist:wght@300;400;500;600;700;800&family=Sora:wght@300;400;500;600;700;800&display=swap": "assets/a77f86371bc389ee_css2.css", "https://fonts.googleapis.com/css2?family=Newsreader:opsz,wght@6..72,400..800&family=Google+Sans+Flex:wght@400;500;600;700&family=Oswald:wght@300;400;500;600;700&family=DM+Sans:wght@300;400;500;600;700&display=swap": "assets/19612a24da94d441_css2.css", "https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=Fraunces:opsz,wght@9..144,300..900&family=Lora:wght@400;500;600;700&family=GFS+Didot&family=Libre+Baskerville:wght@400;700&display=swap": "assets/66b1e43fa52a5922_css2.css", "https://fonts.googleapis.com/css2?family=Chewy&family=Foldit:wght@400;500;600;700&family=Oi&family=Honk&family=Nabla&display=swap": "assets/c31766c0818ab1ee_css2.css", "https://aura-estates.aura.build/assets/index-BSBwsLzr.js": "assets/index-BSBwsLzr.js", "https://rawcdn.githack.com/disposable/disposable-email-domains/master/domains.json": "assets/f2966682353488bc_domains.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_react_projects?select=*&slug=ilike.aura-estates": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_shared_react_project_by_slug": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_react_projects?select=*&custom_domain=ilike.aura-estates.aura.build": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_shared_react_project_by_domain": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_react_projects?select=*&custom_domain=ilike.aura.build": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=*&slug=ilike.aura-estates": "assets/6dd8336d98f94766_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=slug%2Ccreated_at&user_id=eq.9109ecbb-cdc4-4815-981e-2ea83be13765&order=created_at.desc": "assets/31ad19812194cc2d_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/public_author_profiles?select=id%2Cfull_name%2Cavatar_url%2Cbio%2Cslug%2Ccreated_at%2Cviews%2Cis_featured%2Cwebsite%2Clocation%2Cis_pro&id=in.%289109ecbb-cdc4-4815-981e-2ea83be13765%29": "assets/7a176beb5603e5e9_public_author_profiles.json", "https://aura-estates.aura.build/logo-aura-gray.svg": "assets/23a9f32ff7d46956_logo-aura-gray.svg", "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&display=swap": "assets/dc82868d160599b9_css2.css", "https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700&display=swap": "assets/0fd1aded27a142a9_css2.css", "https://fonts.googleapis.com/css2?family=DM+Serif+Display&display=swap": "assets/ab84ea1329f67b1e_css2.css", "https://fonts.gstatic.com/s/inter/v20/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2": "assets/c940764593d0fe5d_UcC73FwrK3iLTeHuS_nVMrMxCp50Sj.woff2", "https://cdn.tailwindcss.com/3.4.17": "assets/176e894661aa9cdc_3.4.17", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/preview-images/aura-estates.png": "assets/e84e38ce1d0973bb_aura-estates.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/cdc1049c-42bd-4031-b8c8-9734c8f86824_320w.webp": "assets/a1d9aeb672456efe_cdc1049c-42bd-4031-b8c8-9734c8.webp", "https://unpkg.com/lucide@1.17.0/dist/umd/lucide.min.js": "assets/5e943127343691a9_lucide.min.js", "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80": "assets/879817208c62b210_photo-1560250097-0b93528c311a.avif", "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80": "assets/5e68cf288ce8aa6d_photo-1519085360753-af0119f7cb.avif", "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js": "assets/65f6c13748b0c8d8_ScrollTrigger.min.js", "https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js": "assets/efc85c7eb1418197_gsap.min.js", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/6d175901-404a-4952-9039-0acd551851ed_320w.webp": "assets/3c07051408c1176b_6d175901-404a-4952-9039-0acd55.webp", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/30104e3c-5eea-4b93-93e9-5313698a7156_1600w.webp": "assets/32eb51b41af293d2_30104e3c-5eea-4b93-93e9-531369.webp", "https://fonts.gstatic.com/s/dmserifdisplay/v17/-nFnOHM81r4j6k0gjAW3mujVU2B2G_Bx0vrx52g.woff2": "assets/f273cf2c9ce9bc7d_-nFnOHM81r4j6k0gjAW3mujVU2B2G_.woff2", "https://fonts.gstatic.com/s/dmsans/v17/rP2Yp2ywxg089UriI5-g4vlH9VoD8Cmcqbu0-K6z9mXg.woff2": "assets/468d56b6b25b05b7_rP2Yp2ywxg089UriI5-g4vlH9VoD8C.woff2", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a9f2a6f7-f473-484f-9db4-504cae45afd1_320w.webp": "assets/adff1a8434d79651_a9f2a6f7-f473-484f-9db4-504cae.webp", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_share_project_context": "assets/2f0a223d6449093f_get_public_share_project_conte.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/91126dae-53d0-49d3-b421-2b3d436408b8_320w.png": "assets/14d0308ffd845c43_91126dae-53d0-49d3-b421-2b3d43.png", "https://www.google.com/pagead/1p-user-list/17731977471/?random=1781207149098&cv=11&fst=1781204400000&bg=ffffff&guid=ON&async=1&en=gtag.config&gtm=45je66a1h2v9218448198za200zd9218448198xec&gcd=13l3l3l3l1l1&dma=0&tag_exp=115938465~115938468~117776794~119456239~119456247&u_w=1920&u_h=1080&url=https%3A%2F%2Faura-estates.aura.build%2F&rcb=15&frm=1&tiba=Aura%20Estates%20%7C%20Premium%20Real%20Estate&hn=www.googleadservices.com&npa=0&pscdl=noapi&uaa=x86&uab=64&uafvl=Chromium%3B148.0.7778.96%7CHeadlessChrome%3B148.0.7778.96%7CNot%252FA)Brand%3B99.0.0.0&uamb=0&uam=&uap=macOS&uapv=10_15_7&uaw=0&data=event%3Dgtag.config&ept=9&rfmt=3&fmt=3&is_vtc=1&cid=CAQS1AEAEQoqgU9UfaCjPcHEgYVGdqm12Z5b9ektfjbsRG_pb3ZilGPCjgUg8xi_xaisyXvpPVJ2WNZS6S51y61-YQcv6hXRijFXNMbRYN-Gv3N9nmD1xlfQXiq1bFFkGT6rVV1aRixgcP-5gHq0SHSLY0sCNYyoOBIXp2Am8rGMAPqDBdLWhb8Tu8I5flIZUQUDLTuoB431PYskM94tCr57UwQ35bAOpNDcu511JisKo2BXMucnCSaDNsjRBTub6-BLZykHLzzu7NjaLgKs7oN39LdiBtF-rw&random=2396658003&rmt_tld=0&ipr=y": "assets/ef1955ae757c8b96_file.gif", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=code%2Cprivate%2Cuser_id%2Cshare_source_code&slug=ilike.sequra-wealth": "assets/d8230f917101a599_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/66a54053-738a-4db5-8715-740cc463958c_3840w.png": "assets/59d31114598ad5b7_66a54053-738a-4db5-8715-740cc4.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/662b395e-d31e-417d-8b67-f60cd783052e_3840w.png": "assets/47ba7b428ac7ea14_662b395e-d31e-417d-8b67-f60cd7.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/d3741b9d-7e0b-4ea3-9166-401eb8c2696e_3840w.png": "assets/ea6bcc1190113b27_d3741b9d-7e0b-4ea3-9166-401eb8.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/projects?select=transition_type%2Ctransition_duration_ms%2Ctransition_easing%2Ctransition_distance_px&id=eq.8e9849fa-7ec7-4c03-8172-89a85e04de69": "assets/4f53cda18c2baa0c_shared_react_projects.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/generated-videos/9109ecbb-cdc4-4815-981e-2ea83be13765/1779255254276-22e12670-bcb8-423c-b49a-84dd10414eb9.mp4": "assets/fba988a75d88edc6_1779255254276-22e12670-bcb8-42.mp4", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/a832ad90-a899-4ad3-a89f-383330411174_3840w.png": "assets/cbfecf8eadce8a44_a832ad90-a899-4ad3-a89f-383330.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/rpc/get_public_project_chats_for_share": "assets/89d18e03dd91e89e_get_public_project_chats_for_s.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/rest/v1/shared_code?select=code%2Cprivate%2Cuser_id%2Cshare_source_code&slug=ilike.sequra-fintech": "assets/39a8e85243c77d0f_shared_code.json", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/888df594-f216-4947-87d8-f376282c3108_3840w.png": "assets/ad45dd30549bb42f_888df594-f216-4947-87d8-f37628.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/41d21a4d-1115-4da8-a22f-be6134477d28_3840w.png": "assets/7aff5e03434dfcb4_41d21a4d-1115-4da8-a22f-be6134.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/generated-videos/9109ecbb-cdc4-4815-981e-2ea83be13765/1779682946127-64f8684a-b85f-4722-9f37-cc3ca5858b50.mp4": "assets/25de5cb9c42d92e2_1779682946127-64f8684a-b85f-47.mp4", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/e8f80f43-b369-4f9a-b7be-e207d620424a_3840w.png": "assets/6eab7067667ab92c_e8f80f43-b369-4f9a-b7be-e207d6.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/4aaec83e-20d7-4e47-a5eb-bf5b935c70eb_3840w.png": "assets/997b74307d042c00_4aaec83e-20d7-4e47-a5eb-bf5b93.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5d9d8ce8-902d-4a3d-b83a-0ef3112a4ae8_3840w.png": "assets/a279e1741cbf25ae_5d9d8ce8-902d-4a3d-b83a-0ef311.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/5b7e525d-1728-45b7-b451-ccb53cb4fa20_3840w.png": "assets/2f2cee022c5d3fdc_5b7e525d-1728-45b7-b451-ccb53c.png", "https://hoirqrkdgbmvpwutwuwj.supabase.co/storage/v1/object/public/assets/assets/1ec66a08-bc03-4284-be4c-e91826256c09_3840w.png": "assets/7a1eba9114c23c01_1ec66a08-bc03-4284-be4c-e91826.png", "https://unpkg.com/lucide@latest": "assets/5e943127343691a9_lucide.min.js", "https://cdn.tailwindcss.com": "assets/176e894661aa9cdc_3.4.17", "https://aura-estates.aura.build/assets/base-80a1f760-BMANdjq3.js": "assets/base-80a1f760-BMANdjq3.js", "https://aura-estates.aura.build/assets/index-599aeaf7-DyMl5Y2K.js": "assets/index-599aeaf7-DyMl5Y2K.js", "https://aura-estates.aura.build/assets/App.js": "assets/App.js", "https://aura-estates.aura.build/assets/consoleHook-59e792cb-BH_unekZ.js": "assets/consoleHook-59e792cb-BH_unekZ.js", "https://aura-estates.aura.build/assets/productionTransform-B69cSEas.js": "assets/productionTransform-B69cSEas.js", "https://aura-estates.aura.build/assets/DesignSystemPromptPopoverContent-BZ46zww3.js": "assets/DesignSystemPromptPopoverContent-BZ46zww3.js", "https://aura-estates.aura.build/assets/jszip.min-B-HHDaxS.js": "assets/jszip.min-B-HHDaxS.js", "https://aura-estates.aura.build/assets/index-YV0NrjQ3.js": "assets/index-YV0NrjQ3.js", "https://aura-estates.aura.build/assets/index-DMAnJNTf.js": "assets/index-DMAnJNTf.js"};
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

      // Initialize Icons
      lucide.createIcons();

      // GSAP Setup
      gsap.registerPlugin(ScrollTrigger);

      // Utility: Wrap text lines for animation
      const wrapLines = (element) => {
          const lines = element.innerHTML.split('<br>');
          element.innerHTML = lines.map(line => `<div class="line-wrapper"><div class="line-inner">${line}</div></div>`).join('');
      };

      // Custom ease for cinematic feel
      const customEase = "power4.out";

      // Initial Load Timeline
      const initTL = gsap.timeline();

      initTL.from(".gs-nav", {
          y: -20,
          opacity: 0,
          duration: 1.2,
          ease: customEase,
          delay: 0.2
      })
      .from(".gs-title .line-inner", {
          y: 120,
          opacity: 0,
          rotationZ: 3,
          duration: 1.5,
          stagger: 0.15,
          ease: "expo.out",
      }, "-=0.8")
      .from(".gs-hero-img-small", {
          width: 0,
          opacity: 0,
          duration: 1.2,
          ease: "expo.out"
      }, "-=1.2")
      .from(".gs-hero-meta", {
          y: 30,
          opacity: 0,
          duration: 1,
          ease: customEase
      }, "-=1")
      .from(".gs-hero-main", {
          y: 100,
          scale: 0.95,
          opacity: 0,
          duration: 1.8,
          ease: "expo.out",
          clearProps: "all"
      }, "-=1.4");

      // Scroll Reveals (Generic)
      gsap.utils.toArray('.gs-reveal-up').forEach(elem => {
          gsap.from(elem, {
              scrollTrigger: {
                  trigger: elem,
                  start: "top 85%",
              },
              y: 50,
              opacity: 0,
              duration: 1.2,
              ease: customEase
          });
      });

      // Text Reveals specific to sections
      gsap.utils.toArray('.gs-reveal-text').forEach(textBlock => {
          // Basic text wrap if not already done manually in HTML
          if(!textBlock.querySelector('.line-wrapper')) {
               const words = textBlock.innerText.split(' ');
               textBlock.innerHTML = '';
               words.forEach(word => {
                   const wrapper = document.createElement('div');
                   wrapper.className = 'line-wrapper mr-2 mb-2 inline-block';
                   wrapper.innerHTML = `<div class="line-inner translate-y-[110%] opacity-0 rotate-2">${word}</div>`;
                   textBlock.appendChild(wrapper);
               });
          }

          gsap.to(textBlock.querySelectorAll('.line-inner'), {
              scrollTrigger: {
                  trigger: textBlock,
                  start: "top 85%",
              },
              y: 0,
              opacity: 1,
              rotationZ: 0,
              duration: 1.2,
              stagger: 0.02,
              ease: "expo.out"
          });
      });

      // Image Parallax / Reveal
      gsap.utils.toArray('.gs-reveal-img').forEach(container => {
          const img = container.querySelector('img');

          gsap.from(container, {
              scrollTrigger: {
                  trigger: container,
                  start: "top 90%",
              },
              scale: 0.8,
              opacity: 0,
              rotation: -5,
              duration: 1.5,
              ease: "expo.out"
          });

          // Parallax inner
          gsap.to(img, {
              yPercent: 15,
              ease: "none",
              scrollTrigger: {
                  trigger: container,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true
              }
          });
      });

      // Stats Reveal & Counter
      const statsSection = document.querySelector('.gs-reveal-scale');
      if(statsSection) {
          gsap.from(statsSection, {
              scrollTrigger: {
                  trigger: statsSection,
                  start: "top 85%",
              },
              scale: 0.95,
              opacity: 0,
              duration: 1.5,
              ease: customEase
          });

          gsap.utils.toArray('.gs-stat').forEach((stat, i) => {
              const counter = stat.querySelector('.counter');
              const target = parseInt(counter.getAttribute('data-target'));

              gsap.from(stat, {
                  scrollTrigger: {
                      trigger: statsSection,
                      start: "top 70%",
                  },
                  y: 40,
                  opacity: 0,
                  duration: 1,
                  delay: i * 0.1,
                  ease: customEase,
                  onStart: () => {
                      gsap.to(counter, {
                          innerHTML: target,
                          duration: 2,
                          ease: "power2.out",
                          snap: { innerHTML: 1 },
                          onUpdate: function() {
                              counter.innerHTML = Math.round(this.targets()[0].innerHTML);
                          }
                      });
                  }
              });
          });
      }

      // Process Cards Stagger
      gsap.utils.toArray('.gs-step-card').forEach((card, i) => {
          gsap.from(card, {
              scrollTrigger: {
                  trigger: card,
                  start: "top 85%",
              },
              x: i % 2 === 0 ? 50 : -50, // Alternate slide direction slightly
              y: 50,
              opacity: 0,
              duration: 1.2,
              ease: "expo.out"
          });
      });

      // Horizontal Scroll Pinned Section
      const portfolioSection = document.getElementById('portfolio-section');
      const cardsTrack = document.querySelector('.cards-track');

      if (portfolioSection && cardsTrack) {
          // Calculate total scroll distance based on content width vs window width
          let getScrollAmount = () => -(cardsTrack.scrollWidth - window.innerWidth + 100);

          const tween = gsap.to(cardsTrack, {
              x: getScrollAmount,
              ease: "none"
          });

          ScrollTrigger.create({
              trigger: portfolioSection,
              start: "top top",
              end: () => `+=${getScrollAmount() * -1}`,
              pin: true,
              animation: tween,
              scrub: 1,
              invalidateOnRefresh: true
          });

          // Card specific animations during scrub
          gsap.utils.toArray('.property-card').forEach((card, i) => {
              gsap.from(card, {
                  scrollTrigger: {
                      trigger: portfolioSection,
                      start: "top top",
                      end: () => `+=${getScrollAmount() * -1}`,
                      scrub: 1,
                  },
                  y: (i % 2 === 0) ? 40 : -40, // slight up/down bobbing while scrolling
                  ease: "sine.inOut"
              });
          });
      }

      // SVG Path Animations (The flowing lines)
      gsap.utils.toArray('.path-anim').forEach(path => {
          const length = path.getTotalLength();
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });

          gsap.to(path, {
              strokeDashoffset: 0,
              ease: "none",
              scrollTrigger: {
                  trigger: path.closest('section') || path.closest('div'),
                  start: "top 90%",
                  end: "bottom top",
                  scrub: 1
              }
          });
      });

      // Global Parallax for elements with data-speed
      gsap.utils.toArray('[data-speed]').forEach(elem => {
          const speed = elem.getAttribute('data-speed');
          gsap.to(elem, {
              y: () => (1 - speed) * 100 * -1, // Simple parallax calc
              ease: "none",
              scrollTrigger: {
                  trigger: elem.parentElement,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true
              }
          });
      });
    
