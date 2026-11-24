export function renderBodyBlocks(container, blocks) {
  if (!Array.isArray(blocks)) return;

  for (const block of blocks) {
    if (!block || typeof block !== 'object') continue;

    if (block.type === 'paragraph' && typeof block.text === 'string') {
      const paragraph = document.createElement('p');
      paragraph.textContent = block.text;
      container.append(paragraph);
      continue;
    }

    if (block.type === 'heading') {
      const level = Number(block.level);
      if (!Number.isInteger(level) || level < 2 || level > 4) continue;
      const heading = document.createElement(`h${level}`);
      heading.textContent = String(block.text ?? '');
      container.append(heading);
      continue;
    }

    if (block.type === 'list' && Array.isArray(block.items)) {
      const list = document.createElement('ul');
      for (const item of block.items) {
        const listItem = document.createElement('li');
        listItem.textContent = String(item);
        list.append(listItem);
      }
      container.append(list);
      continue;
    }

    if (block.type === 'callout') {
      const callout = document.createElement('div');
      callout.className = 'callout';
      if (typeof block.title === 'string' && block.title.trim()) {
        const title = document.createElement('p');
        title.className = 'callout__title';
        title.textContent = block.title;
        callout.append(title);
      }
      const text = document.createElement('p');
      text.textContent = String(block.text ?? '');
      callout.append(text);
      container.append(callout);
    }
  }
}
