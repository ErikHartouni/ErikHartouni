set -eu
cat docs/data.js docs/graph.js - <<'JS' | node
for(const y of Object.keys(calendar))for(const light of [false,true])for(const still of [false,true])require("fs").writeFileSync("docs/"+(light?"blue":"red")+(y===today.slice(0,4)?"":y)+(still?"-still":"")+".svg",graph(y,light,still))
JS
python3 make_readme.py
