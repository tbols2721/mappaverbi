import assert from 'node:assert/strict'

export async function checkDictionary(browser,url){
  const context=await browser.newContext({viewport:{width:1280,height:900}})
  const origins=new Set(),errors=[]
  const origin=new URL(url).origin
  await context.route('**/*',async route=>{
    const target=new URL(route.request().url())
    if(target.origin!==origin){origins.add(target.origin);await route.abort();return}
    await route.continue()
  })
  try{
  const page=await context.newPage()
  page.on('pageerror',error=>errors.push(error.message))
  const dialog=page.getByRole('dialog')
  const button=(name)=>dialog.getByRole('button',{name,exact:true})
  await page.goto(url+'#learn/dictionary')
  await dialog.getByRole('heading',{name:'Find a biblical person or place'}).waitFor()
  const query=dialog.getByRole('searchbox',{name:'Search people and places'})
  await query.fill('Shechem')
  await button('Shechem · person Gen 33:19').waitFor()
  assert.ok(await dialog.locator('[data-entity-id="place-shechem-gen12-6"]').count())
  await dialog.locator('[data-entity-id="person-shechem-gen33-19"]').click()
  await dialog.getByText(/Son of Hamor, named in Genesis/).waitFor()
  assert.equal(await button('Show offline map').count(),0)
  await dialog.getByRole('link',{name:'STEP Bible · TIPNR'}).waitFor()
  assert.equal(await dialog.getByRole('link',{name:'STEP Bible · TIPNR'}).getAttribute('rel'),'noopener noreferrer')
  await button('Back').click()
  assert.equal(await query.inputValue(),'Shechem')
  await dialog.locator('[data-entity-id="place-shechem-gen12-6"]').click()
  await dialog.getByText(/Tell Balatah · 32\.2136/).waitFor()
  await button('Show offline map').click()
  await dialog.getByRole('img',{name:/Map of selected places/}).waitFor()
  await dialog.getByText(/not proof of an exact ancient site/).waitFor()
  await button('Back').click()
  await query.fill('Raphael')
  const raphael=dialog.locator('[data-entity-id="person-dc-raphael"]')
  await raphael.waitFor()
  await raphael.click()
  await dialog.getByRole('combobox',{name:'Dictionary reference edition'}).selectOption('kjv')
  await dialog.getByText('Not available in selected edition',{exact:true}).first().waitFor()
  assert.equal(await dialog.locator('.dictionary-reference button').count(),0)
  await dialog.getByRole('combobox',{name:'Dictionary reference edition'}).selectOption('cpdv')
  await dialog.getByText(/Verified named occurrence/).first().waitFor()
  // The direct local route is safe even for structurally valid but unknown IDs.
  await page.goto(url+'#learn/dictionary/person-unknown-identity')
  await dialog.getByText('This dictionary identity is not available. Search the indexed names.').waitFor()
  assert.deepEqual(errors,[])
  assert.deepEqual([...origins],[])
  // Existing SW precaches the local lazy chunks, including both source sets.
  await page.evaluate(()=>navigator.serviceWorker.ready)
  if(!await page.evaluate(()=>!!navigator.serviceWorker.controller))await page.reload()
  await dialog.getByRole('heading',{name:'Find a biblical person or place'}).waitFor()
  await context.unroute('**/*')
  await context.setOffline(true)
  await page.goto(url+'#learn/dictionary/person-hamor-gen33-19/cpdv')
  await dialog.getByText(/Father of Shechem/).waitFor()
  assert.equal(await button('Show offline map').count(),0)
  console.log('Dictionary search, person/place distinctions, sources, offline map, edition limits, unknown IDs and SW reload passed.')
  }finally{await context.close()}
}
