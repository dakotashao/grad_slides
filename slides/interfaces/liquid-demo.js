// Slide demo for Liquid Dial: it starts at night with the lights low, picks Reading, then switches to Night, then tunes the floor lamp.
const dimRoom = () => frame.contentWindow.postMessage('liquid-dial:dim', '*');
KIT.demo(async c => {
  syncZoom(); await c.wait(inCard ? 1400 : 600);
  // Scenes: point at a couple, pick Reading — the room comes up
  await c.move(...lobe('Scenes'), 700); await c.wait(500);
  await c.click(...lobe('Scenes')); await c.wait(1000);
  await c.move(...spot(face(2)), 480); await c.wait(900);   // Movie
  await c.click(...spot(face(0)), 520); await c.wait(2000); // Reading
  // back to Scenes and switch to Night — the room goes dark
  await c.click(...lobe('Scenes')); await c.wait(700);   // first click folds back to Scenes, the second opens it
  await c.click(...lobe('Scenes')); await c.wait(900);
  await c.move(...spot(face(3)), 480); await c.wait(700);
  await c.click(...spot(face(3))); await c.wait(2000);
  // the floor lamp: bring it up a little, then settle it lower
  await c.click(...lobe('Floor lamp')); await c.wait(700);
  await c.click(...lobe('Floor lamp')); await c.wait(900);   // first click focuses it, the second opens it
  const tank = dial('.tank'), now = parseInt(dial('.mid').innerText.match(/(\d+)%/)?.[1] ?? 0, 10) / 100;
  await c.move(...spot(tank, 1 - now)); await c.drag(...spot(tank, .35), 1000); await c.wait(700);
  await c.drag(...spot(tank, .6), 800); await c.up(); await c.wait(1400);
  await c.click(...toStage(380, 600)); await c.wait(600);
}, { reset() {
  frame.contentWindow.postMessage('liquid-dial:rest', '*'); wide = false;
  const dn = dial('#dn'); if (dn && dn.getAttribute('aria-checked') !== 'false') dn.click();
  dimRoom();
} });
dimRoom();
