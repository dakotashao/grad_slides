 const st = document.getElementById('stage'); st.dataset.demo = '';
KIT.demo(async c => {
  const side = id => c.at(`[data-side-id="${id}"] .name`, .5, .5);
  const row = id => c.at(`[data-leaf="${id}"] .t`, .4, .5);
  const across = async id => { const [x, y] = c.at(`[data-side-id="${id}"] .name`, .05, .5); await c.move(x, y, 380); await c.move(...c.at(`[data-side-id="${id}"] .name`, .95, .5), 520); };
  await c.wait(400);
  await across('red'); await across('gold'); await across('brown');           // brush the names: the letters swing
  await c.move(...side('red'), 400); await c.wait(200); await c.click(); await c.wait(1000);
  for (const id of ['maple', 'sweetgum', 'sassafras']) { await c.move(...row(id), 320); await c.wait(450); }
  await c.move(...side('gold'), 450); await c.wait(150); await c.click(); await c.wait(1000);   // the other group blows shut
  for (const id of ['ginkgo', 'birch', 'aspen', 'tulip']) { await c.move(...row(id), 300); await c.wait(400); }
  await c.move(...side('brown'), 450); await c.wait(150); await c.click(); await c.wait(1000);
  for (const id of ['beech', 'oak']) { await c.move(...row(id), 320); await c.wait(450); }
  await c.click(); await c.wait(3200);                                           // the oak's page: letters drift in on the wind
  await c.move(...c.at('.back', .5, .5), 600); await c.wait(200); await c.click(); await c.wait(1000);
  await c.leave(); await c.wait(600);
}, { reset() {} });
 