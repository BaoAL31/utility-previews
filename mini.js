'use strict';
const form = document.querySelector('form');
const save = document.querySelector('#save');
const preview = document.querySelector('#preview');
const message = document.querySelector('#status');
let version = 0;
function resetResult() {
  version++;
  if (save.hasAttribute('href')) URL.revokeObjectURL(save.href);
  save.removeAttribute('href');
  save.hidden = true;
  preview.removeAttribute('src');
  message.textContent = '';
}
form.oninput = resetResult;
form.onsubmit = async event => {
  event.preventDefault();
  resetResult();
  const ticket = version;
  const file = form.elements.file.files[0];
  const type = 'image/' + form.elements.format.value;
  const edge = Number(form.elements.edge.value);
  if (!file || file.size > 30000000 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    message.textContent = 'Choose a JPEG, PNG or WebP file of 30 MB or less.';
    return;
  }
  const button = form.querySelector('button');
  button.disabled = true;
  message.textContent = 'Converting…';
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
    if (ticket !== version) return;
    const scale = Math.min(1, edge / Math.max(bitmap.width, bitmap.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(bitmap.width * scale));
    canvas.height = Math.max(1, Math.round(bitmap.height * scale));
    const ctx = canvas.getContext('2d');
    if (type === 'image/jpeg') {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const result = await new Promise(resolve => canvas.toBlob(resolve, type, 0.85));
    if (ticket !== version) return;
    if (!result || result.type !== type) throw Error();
    save.href = URL.createObjectURL(result);
    preview.src = save.href;
    save.download = 'resized.' + (type === 'image/jpeg' ? 'jpg' : 'webp');
    save.hidden = false;
    message.textContent = `${canvas.width} × ${canvas.height} px · ${Math.ceil(result.size / 1024)} KB`;
  } catch {
    if (ticket === version) message.textContent = 'Conversion failed. Try a smaller image or a different format.';
  } finally {
    bitmap?.close();
    button.disabled = false;
  }
};
