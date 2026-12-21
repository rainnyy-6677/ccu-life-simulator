// Node.js only. Never copy the project root into the deployment.
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const assert = require("node:assert/strict");
process.chdir(path.resolve(__dirname, ".."));
const files = new Map();
function include(file, data) {
  assert(/^[\w./-]+$/.test(file) && !file.startsWith("/") && !file.includes(".."), file);
  let dir = ".";
  for (const part of file.split("/")) {
    assert(fs.readdirSync(dir).includes(part), "Missing or case mismatch: " + file);
    dir = path.join(dir, part);
    assert(!fs.lstatSync(dir).isSymbolicLink(), "Link not allowed: " + file);
  }
  const bytes = data === undefined ? fs.readFileSync(file) : Buffer.from(data);
  assert(bytes.length, file);
  if (/\.(js|html|css|svg)$/.test(file)) {
    const source = bytes.toString("utf8");
    const sensitive = /docs\.google\.com|Google Sheets|[A-Z]:[\\/]Users[\\/]|[\w.+-]+@[\w.-]+\.[a-z]{2,}|09\d{8}\b|-----BEGIN .*PRIVATE KEY|gh[pousr]_[\w]+|github_pat_|AKIA[A-Z0-9]{16}|AIza[\w-]{35}|sk-[\w-]{20,}|sb_secret_|SUPABASE_SECRET_KEY|(?:api[_-]?key|password|secret|access[_-]?token)\s*[:=]/i;
    assert(!sensitive.test(source), "Review potentially private content: " + file);
  }
  files.set(file, bytes);
}
function readData(file, names) {
  // Only trusted local generated JS, never evaluate spreadsheet cells.
  return vm.runInNewContext(fs.readFileSync(file,"utf8")+"\n;({"+names+"})", {}, {timeout:3000});
}
function declare(name, value) {
  return "const "+name+" = "+JSON.stringify(value, (key,v)=>{
    if (typeof v === "function") throw Error("Unsupported executable condition: "+key);
    return v;
  })+";\n";
}
for(const file of ["index.html","style.css","feedback.js","inbox.html","inbox.js","ui.js","rarity.generated.js","story.js","game.js","campuses.js","endings.js",
  "assets/campus.svg","assets/pineapple.svg","assets/fonts/jf-openhuninn/LICENSE",
  "assets/fonts/jf-openhuninn/jf-openhuninn-2.1.ttf"]) include(file);

const {eventCatalog, generatedEvents, endingRows} = readData("events.generated.js","eventCatalog,generatedEvents,endingRows");
const playable = generatedEvents.map(({issues,memo,line,...event})=>({
  ...event, choices:event.choices.map(({raw,line,memo,...choice})=>choice)
}));
// Keep direct endings for the gallery without shipping the unreleased story drafts.
const archivedEndings = eventCatalog.filter(e=>!generatedEvents.includes(e))
  .flatMap(e=>e.choices.flatMap(c=>c.outcomes.filter(o=>o.directEnding).map(o=>({directEnding:o.directEnding}))));
const rows = endingRows.map(({source_page,...row})=>row);
include("events.generated.js",declare("generatedEvents",playable)+declare("endingRows",rows)+
  declare("galleryOnly",archivedEndings)+"const eventCatalog = [...generatedEvents, {choices:[{outcomes:galleryOnly}]}];\n");
const endings = [...rows,...eventCatalog.flatMap(e=>e.choices.flatMap(c=>c.outcomes.map(o=>o.directEnding).filter(Boolean)))];
for(const row of endings) include("assets/endings/"+row.ending_id+".svg");

const data = {};
for(const [file,name] of [["characters.generated.js","characterData"],["basic-events.generated.js","generatedBasicEvents"],
  ["abs-events.generated.js","generatedAbsEvents"],["reactions.js","basicReactions"]]){
  data[name]=readData(file,name)[name];
  include(file,declare(name,data[name]));
}
for (const avatar of data.characterData.avatars) include(avatar);
for (const avatar of Object.values(data.characterData.namedAvatars)) include(avatar);
for (const group of Object.values(data.basicReactions)) {
  for (const reaction of Object.values(group)) include(reaction.image);
}
assert(playable.length && data.generatedBasicEvents.length && data.generatedAbsEvents.length);
assert(files.get("index.html").toString().includes('name="robots" content="noindex'));
function verifyDirectory(dir, prefix="") {
  for (const item of fs.readdirSync(dir, {withFileTypes:true})) {
    const name=prefix+item.name;
    assert(!item.isSymbolicLink(),name);
    if(item.isDirectory()) verifyDirectory(path.join(dir,item.name),name+"/");
    else assert(files.has(name),"Unexpected deployment file, use a clean output folder: "+name);
  }
}
// Stamp the client so a tab opened before a release reports its own build.
const version = process.env.VERCEL_GIT_COMMIT_SHA || require("node:crypto").createHash("sha256")
  .update(Buffer.concat([...files.values()])).digest("hex");
include("feedback.js", files.get("feedback.js").toString().replace('"local-build"', JSON.stringify(version)));
const output="dist";
fs.mkdirSync(output,{recursive:true});
assert(!fs.lstatSync(output).isSymbolicLink());
verifyDirectory(output);
for (const [name,bytes] of files) {
  const dest=path.join(output,name);
  fs.mkdirSync(path.dirname(dest),{recursive:true});
  fs.writeFileSync(dest,bytes);
}
console.log("Alpha build:",files.size,"files;",playable.length,"regular,",data.generatedBasicEvents.length,
  "BAS,",data.generatedAbsEvents.length,"ABS,",endings.length,"endings");
