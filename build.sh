set -eu
cat docs/data.js docs/graph.js - <<'JS' | node
for (const light of [false,true]) require('fs').writeFileSync('docs/'+(light?'blue':'red')+'.svg',graph(today.slice(0,4),light))
JS
