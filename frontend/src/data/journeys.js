// ILLUSTRATIVE MOCK DATA. Not real predictions, schedules or railway data.
export const journeys = [
 { id:'north-fog', label:'Lucknow to Delhi to Jaipur (December fog)', train1:'12401', train2:'12987', station:'New Delhi',
   t1Name:'Gomti Night Express', t2Name:'Marudhar Intercity', scheduledArr:'05:40', connDep:'06:00', window:20, delay:25, transfer:12, accessExtra:10,
   reason:'Dense fog is common on the north Indian plains in December, and this leg has run late on foggy mornings.',
   alts:[{no:'12988',name:'Jaipur Morning Link',dep:'06:55',wait:75,route:'New Delhi, Gurgaon, Alwar, Jaipur'},{no:'12414',name:'Rajasthan Day Express',dep:'08:10',wait:150,route:'New Delhi, Rewari, Jaipur'}]},
 { id:'west-monsoon', label:'Mumbai to Pune to Kolhapur (monsoon)', train1:'11029', train2:'11023', station:'Pune Junction',
   t1Name:'Deccan Coast Express', t2Name:'Sahyadri Link', scheduledArr:'14:10', connDep:'14:50', window:40, delay:15, transfer:14, accessExtra:10,
   reason:'Heavy rain in the ghat section slows trains in June to September. A 15-minute delay still leaves time to spare.',
   alts:[]},
 { id:'east-mixed', label:'Kolkata to Patna to Varanasi (winter)', train1:'12301', train2:'12391', station:'Patna Junction',
   t1Name:'Eastern Dawn Express', t2Name:'Ganga Shuttle', scheduledArr:'09:20', connDep:'09:50', window:30, delay:18, transfer:10, accessExtra:12,
   reason:'Light fog is likely. The delay is small, but your transfer is tight if you need extra time.',
   alts:[{no:'12392',name:'Ganga Afternoon Link',dep:'11:30',wait:120,route:'Patna, Buxar, Mughal Sarai, Varanasi'}]}
]
export const weather = [
 {route:'Lucknow to Delhi',cond:'Dense fog',peak:[11,0,1],note:'Dec to Jan, early morning'},
 {route:'Mumbai to Pune',cond:'Heavy monsoon rain',peak:[5,6,7,8],note:'Jun to Sep, ghat section'},
 {route:'Kolkata to Patna',cond:'Light fog, rain bursts',peak:[11,0,6,7],note:'Dec to Jan, Jul to Aug'}]
export const months=['J','F','M','A','M','J','J','A','S','O','N','D']
export const features=['AI Train Delay Prediction','Smart Connection Risk Score','Missed Connection Rescue','Platform Transfer Intelligence','Proactive Alerts','Delay Ripple Analysis','Weather-Based Disruption Prediction','Offline Journey Mode','Passenger Accessibility Mode','Why This Alert?']
export const featureText=['Learns from past delays, weather and season.','One clear score for each connection.','Next trains, waiting time and route if you miss it.','Counts the walk, stairs and platform change.','A nudge when your risk changes.','See how one late train moves every later leg.','Fog and monsoon patterns by route.','Your plan stays readable without signal.','Extra transfer time for those who need it.','A plain sentence on why you were warned.']
export const toMin=t=>{const [h,m]=t.split(':').map(Number);return h*60+m}
export const fmt=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')}
export function assess(j,access){const transfer=j.transfer+(access?j.accessExtra:0);const slack=j.window-j.delay-transfer
 const level=slack>=10?'safe':slack>=0?'moderate':'high';return {transfer,slack,level}}
