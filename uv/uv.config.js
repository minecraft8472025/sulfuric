(() => {
  // Locate /uv/ folder base so it works from subpaths/jsDelivr/GH pages.
  const p = self.location.pathname;
  const i = p.indexOf('/uv/');
  let base = i >= 0 ? p.slice(0, i) : p.slice(0, p.lastIndexOf('/') + 1);
  if (!base.endsWith('/')) base += '/';
  const uvBase = base + 'uv/';

  self.__uv$config = {
    prefix: uvBase + 'service/',
    encodeUrl: Ultraviolet.codec.xor.encode,
    decodeUrl: Ultraviolet.codec.xor.decode,
    handler: uvBase + 'uv.handler.js',
    client: uvBase + 'uv.client.js',
    bundle: uvBase + 'uv.bundle.js',
    config: uvBase + 'uv.config.js',
    sw: uvBase + 'uv.sw.js',
  };
})();
