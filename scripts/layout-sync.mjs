const blockPattern = (name) =>
  new RegExp(`<!--\\s*${name}:start\\s*-->[\\s\\S]*?<!--\\s*${name}:end\\s*-->`);

const innerPattern = (name) =>
  new RegExp(`<!--\\s*${name}:start\\s*-->([\\s\\S]*?)<!--\\s*${name}:end\\s*-->`);

export function replaceMarkedBlock(html, name, partial) {
  if (!blockPattern(name).test(html)) {
    throw new Error(`Missing <!-- ${name}:start --> and <!-- ${name}:end --> markers`);
  }
  return html.replace(
    blockPattern(name),
    `<!-- ${name}:start -->${partial}<!-- ${name}:end -->`
  );
}

export function readMarkedBlock(html, name) {
  const match = html.match(innerPattern(name));
  if (!match) {
    throw new Error(`Missing <!-- ${name}:start --> and <!-- ${name}:end --> markers`);
  }
  return match[1];
}

export function syncPage(html, partials) {
  return replaceMarkedBlock(
    replaceMarkedBlock(html, 'header', partials.header),
    'footer',
    partials.footer
  );
}
