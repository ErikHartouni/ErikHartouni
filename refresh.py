import datetime as dt, json, re, urllib.request, pathlib
today=dt.datetime.now(dt.timezone.utc).date()
D=pathlib.Path('docs')
data={}
for year in range(2023,today.year+1):
 start=dt.date(year,1,1)
 end=min(today,dt.date(year,12,31))
 page=urllib.request.urlopen(f'https://github.com/users/ErikHartouni/contributions?from={start}&to={end}',timeout=45).read().decode()
 days=dict(re.findall(r'data-date="([0-9-]+)"[^>]* id="([^"]+)"',page))
 tips=dict(re.findall(r'for="(contribution-day-component-[^"]+)"[^>]*>(No|[0-9,]+) contribution',page))
 vals={}
 for i in range((end-start).days+1):
  date=str(start+dt.timedelta(days=i))
  n=tips[days[date]]
  if n!='No':vals[date]=int(n.replace(',',''))
 data[str(year)]=vals
 print(year,sum(vals.values()),flush=True)
(D/'data.js').write_text('const calendar='+json.dumps(data)+';const today="'+str(today)+'";')
