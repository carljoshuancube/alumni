import React,{useState,useEffect,useMemo,useRef,useCallback} from 'react';
import {createRoot} from 'react-dom/client';
import {html} from './htm.js';

/* ---------- data: 20 schools (uniform fields from the catalogue sheet) ---------- */
const PROVINCES=['Harare','Bulawayo','Mashonaland East','Mashonaland West','Matabeleland South','Manicaland','Midlands','Masvingo'];
const SPORT_NOTE='Programme highlights. Confirm current fixtures with the school.';
const S=[
{n:1,id:'prince-edward-school',name:'Prince Edward School',short:'PES',wm:'PRINCE',city:'Harare',prov:'Harare',est:1898,motto:'Tot Facienda Parum Factum',mottoEn:'So much to do, so little done',kind:'Boys · Government · Boarding & day',nick:'Tigers',alum:'Old Hararians',p:'#6B1A2A',s:'#1F4D33',a:'#C9A227',web:'peschool.co.zw',tel:'',email:'',
 hist:[['1898','Opens on 13 June in Salisbury as Salisbury Grammar.'],['1906','Renamed Salisbury High School.'],['1922','Old Hararians Association founded.'],['1925','Takes the name Prince Edward after the Prince of Wales visits; the three-feathers badge follows.']],
 sports:['Rugby','Cricket','Hockey','Athletics'],rival:"St George's College, its main sporting rival",legends:['Vusi Sibanda, Zimbabwe cricketer','Prosper Utseya, Zimbabwe cricketer'],
 lum:['Vusi Sibanda, international cricketer','Prosper Utseya, international cricketer'],
 u:['Maroon with bottle-green piping & gold/maroon three-feathers crest','Dark bottle-green with maroon & white diagonal stripes','White collared shirt','Medium grey trousers','Grey socks, brown leather lace-up shoes','School cap'],
 f:{g:'m',bl:'#6B1A2A',tr:'#1F4D33',sh:'#fff',tie:['#1F4D33','#6B1A2A','#fff'],bo:'#8b8e93',so:'#8b8e93',shoe:'#5b3a22',hat:'cap',hc:'#6B1A2A'}},
{n:2,id:'st-georges-college',name:"St George's College",short:'SGC',wm:'SAINTS',city:'Harare',prov:'Harare',est:1896,motto:'Ex Fide Fiducia',mottoEn:'From faith comes confidence',kind:'Boys · Jesuit · Day & boarding',nick:'Saints',alum:'Old Georgians',p:'#C8102E',s:'#151517',a:'#ffffff',web:'stgeorges.co.zw',tel:'',email:'',
 hist:[['1896','Founded in Bulawayo by Fr Marc Barthélemy SJ, with six pupils in a corrugated-iron hut.'],['1912','First permanent buildings opened by Earl Grey.'],['1921','Old Georgians Association formed.'],['1927','Moves to Hartmann Hill in Salisbury (Harare), its present campus.']],
 sports:['Rugby','Cricket','Basketball','Hockey'],rival:'Prince Edward School',legends:['The Saints Wolves basketball programme'],
 lum:['Sir Bruce Keogh, surgeon and former NHS England medical director','Edward Acton, historian and university vice-chancellor','Richie Boucher, banker'],
 u:['Bright scarlet red, no piping, school crest','Red with thin white diagonal stripes','White collared shirt','Grey trousers (F1–4) / black trousers (6th); black pleated skirt (6th girls)','Grey/black socks, black leather shoes','Red floppy hat'],
 f:{g:'m',bl:'#C8102E',tr:null,sh:'#fff',tie:['#C8102E','#fff'],bo:'#8b8e93',so:'#8b8e93',shoe:'#1a1a1a',hat:'floppy',hc:'#C8102E'}},
{n:3,id:'arundel-school',name:'Arundel School',short:'ARU',wm:'ARUNDEL',city:'Harare',prov:'Harare',est:1955,motto:'Gratia et Scientia',mottoEn:'Grace and learning',kind:'Girls · Independent · Day & boarding',nick:'Arundel',alum:'Old Arundelians',p:'#4A2C1D',s:'#0E8C8C',a:'#7FD6D3',web:'arundel.ac.zw',tel:'+263 242 335671',email:'reception@arundel.ac.zw',
 hist:[['1954','A hundred acres of Arundel Farm become the school site, sold to a new board of trustees.'],['1955','School opens in Mount Pleasant, Harare.'],['Today','Only ATS girls’ school in Harare offering full boarding.']],
 sports:['Hockey','Tennis','Swimming','Netball'],rival:'Chisipite Senior School',legends:['Add the school’s sporting legends'],
 lum:['Add notable Old Arundelians'],
 u:['Dark chocolate-brown, no piping, shield crest','Bright teal with narrow white diagonal stripes','White long-sleeved buttoned blouse','Bright teal knee-length pleated skirt','White ankle socks, black leather shoes',"Girls' school hat"],
 f:{g:'f',bl:'#4A2C1D',tr:null,sh:'#fff',tie:['#0E8C8C','#fff'],bo:'#0E8C8C',so:'#fff',shoe:'#1a1a1a',hat:null,pleat:true}},
{n:4,id:'chisipite-senior-school',name:'Chisipite Senior School',short:'CSS',wm:'CHISIPITE',city:'Harare',prov:'Harare',est:1954,motto:'Fons Vitae Caritas',mottoEn:'Love is the fountain of life',kind:'Girls · Independent · Day & boarding',nick:'Chisi',alum:'Fontanians',p:'#1D4D35',s:'#0f2e1f',a:'#ffffff',web:'chisipitesenior.com',tel:'',email:'',
 hist:[['1929','Chisipite begins as a small farm school founded by Maisie Jenkinson.'],['1954','Senior School opens with two staff and 48 girls.'],['Name','“Chisipiti” is Shona for spring; the spring inspired the fountain badge and motto.']],
 sports:['Water polo','Synchronised swimming','Hockey','Tennis'],rival:'Arundel School',legends:['Four houses compete: Spring, St Paul, Patrons, Anderson'],
 lum:['Add notable Fontanians'],
 u:['Bottle-green with thin white piping & white crest','Bottle-green with bold & thin white diagonal stripes','White collared shirt','Dark green tartan pleated skirt','White socks / black opaque tights, black shoes','Official school hat'],
 f:{g:'f',bl:'#1D4D35',tr:'#ffffff',sh:'#fff',tie:['#1D4D35','#fff'],bo:'#23452f',so:'#1a1a1a',shoe:'#1a1a1a',hat:null,pleat:true,tartan:true}},
{n:5,id:'churchill-boys-high-school',name:'Churchill Boys High School',short:'CBHS',wm:'CHURCHILL',city:'Harare',prov:'Harare',est:1950,motto:'Bulldog for ever',mottoEn:'The Bulldog spirit',kind:'Boys · Government · Day & boarding',nick:'Bulldogs',alum:'Winstonians',p:'#4B2A6B',s:'#6E7076',a:'#C9CBD0',web:'churchill.ac.zw',tel:'+263 4 747088',email:'',
 hist:[['1950','Founded as Eastlea Boys High School, first housed at Roosevelt Girls High.'],['1950s','Founding head E.J. Hougaard writes to Sir Winston Churchill, who allows the school to take his name.'],['Tradition','Zimbabwe’s first school pipe band; the bulldog becomes the mascot.']],
 sports:['Cricket','Rugby','Basketball','Athletics'],rival:'Prince Edward School',legends:['Cricketers and rugby players of national calibre'],
 lum:['Add notable Winstonians'],
 u:['Deep purple / regulation school blazer','School livery tie','Grey collared shirt','Grey long trousers','Grey socks, black shoes','School cap'],
 f:{g:'m',bl:'#4B2A6B',tr:null,sh:'#c9cbd0',tie:['#4B2A6B','#9a9ca2'],bo:'#8b8e93',so:'#8b8e93',shoe:'#1a1a1a',hat:'cap',hc:'#4B2A6B'}},
{n:6,id:'dominican-convent-high-school',name:'Dominican Convent High School',short:'DC',wm:'CONVENT',city:'Harare',prov:'Harare',est:1892,motto:'Veritas',mottoEn:'Truth',kind:'Girls · Catholic · Day',nick:'Convent',alum:'Convent Old Girls',p:'#1F4FB5',s:'#8a7448',a:'#D8C7A4',web:'conventharare.co.zw',tel:'',email:'',
 hist:[['1892','Founded on 18 October by Mother Patrick Cosgrave, an Irish nun, with 10 pupils.'],['1900s','Boys move to a separate school, Hartmann House, after ten co-educational years.'],['Today','The oldest school in Harare.']],
 sports:['Netball','Hockey','Swimming','Tennis'],rival:'Arundel School',legends:['Add the school’s sporting legends'],
 lum:['Add notable Convent old girls'],
 u:['Beige, no piping, embroidered crest','Royal blue (6th Form only; none F1–4)','Beige blouse','Royal blue knife-pleated skirt (brown slacks in winter)','Beige socks, brown lace-up/buckle shoes','Royal blue hat with logo'],
 f:{g:'f',bl:'#D8C7A4',tr:null,sh:'#e7dcc3',tie:['#1F4FB5'],bo:'#1F4FB5',so:'#D8C7A4',shoe:'#5b3a22',hat:'floppy',hc:'#1F4FB5',pleat:true}},
{n:7,id:'st-johns-college',name:"St. John's College",short:'SJC',wm:'JOHNS',city:'Harare',prov:'Harare',est:1986,motto:'Dominus Pastor',mottoEn:'The Lord is our shepherd',kind:'Boys (girls in 6th) · Independent · Day',nick:'Rams',alum:'Old Johannians',p:'#0B7A4B',s:'#151517',a:'#9BE0BF',web:'stjohnszim.com',tel:'+263 4 850388',email:'',
 hist:[['1956','St John’s Prep founded by Peter and Barbara Hickman in Borrowdale.'],['1985','First entrance exams sat for a college still under construction on an old maize patch.'],['1986','College opens on 22 January.'],['1990','First Advanced Level classes.']],
 sports:['Rugby','Hockey','Cricket','Basketball'],rival:"St George's College",legends:['New IFA-approved astro turf on the Trust’s grounds'],
 lum:['Add notable Old Johannians'],
 u:['Emerald green with College crest','Emerald green','White shirt (6th Form)','Black trousers (6th Form)','Black socks, black lace-up shoes','School hat'],
 f:{g:'m',bl:'#0B7A4B',tr:null,sh:'#fff',tie:['#0B7A4B'],bo:'#1d1d1f',so:'#1a1a1a',shoe:'#1a1a1a',hat:null}},
{n:8,id:'peterhouse-boys-school',name:"Peterhouse Boys' School",short:'PH',wm:'PETERHOUSE',city:'Marondera',prov:'Mashonaland East',est:1955,motto:'Conditur in Petra',mottoEn:'It is founded on the rock',kind:'Boys · Anglican · Boarding',nick:'Kings',alum:'Petreans',p:'#1D3F9A',s:'#0f2257',a:'#ffffff',web:'peterhouse.co.zw',tel:'',email:'',
 hist:[['1955','Opens under founding Rector Fred Snell with 55 boys; 360 within five years.'],['1985','Springvale House joins the group.'],['1987','Peterhouse Girls’ School opens; Sixth Form becomes co-educational.'],['Estate','Shares its land with Calderwood Park conservation area.']],
 sports:['Rugby','Cricket','Hockey','Fly-fishing & outdoor pursuits'],rival:'Falcon College',legends:['Gary Ballance, England Test cricketer','Tendai Mtawarira, Springbok prop'],
 lum:['Gary Ballance, England cricketer','Tendai “Beast” Mtawarira, Springbok rugby player'],
 u:['Royal blue, no piping, school crest','School tie','White long-sleeved shirt','Black trousers & black belt','Black socks, black lace-up shoes','Peterhouse hat/cap'],
 f:{g:'m',bl:'#1D3F9A',tr:null,sh:'#fff',tie:['#1D3F9A','#fff'],bo:'#1d1d1f',so:'#1a1a1a',shoe:'#1a1a1a',hat:null}},
{n:9,id:'goromonzi-high-school',name:'Goromonzi High School',short:'GHS',wm:'GOROMONZI',city:'Goromonzi',prov:'Mashonaland East',est:1946,motto:'Integrity',mottoEn:'Badge: two shepherds’ crooks (David & Goliath)',kind:'Co-ed · Government · Boarding',nick:'Goromonzi',alum:'Old Goromonzians',p:'#6E1E2B',s:'#4a1019',a:'#C9A227',web:'',tel:'',email:'',
 hist:[['1946','Opens as the first boarding secondary school for Black students in Southern Rhodesia.'],['1946','First African school to prepare pupils for the Cambridge Overseas School Certificate.'],['1954','Admits its first girls.']],
 sports:['Basketball','Chess','Athletics','Football'],rival:'Churchill Boys High School (basketball)',legends:['2014 Harare Schools Chess League champions'],
 lum:['Tizirai Gwata, physician and first Black mayor of Harare','Aeneas Chigwedere, educator and historian'],
 u:['Maroon with school crest','School tie','White/school shirt (verify locally)','Grey trousers','Dark/grey socks, black shoes','Verify locally'],
 f:{g:'m',bl:'#6E1E2B',tr:null,sh:'#fff',tie:['#6E1E2B','#C9A227'],bo:'#8b8e93',so:'#8b8e93',shoe:'#1a1a1a',hat:null}},
{n:10,id:'kutama-college',name:'Kutama College',short:'KC',wm:'KUTAMA',city:'Zvimba',prov:'Mashonaland West',est:1914,motto:'Esse Quam Videri',mottoEn:'To be, rather than to seem',kind:'Co-ed · Catholic (Marist) · Boarding',nick:'Kutama',alum:'Old Kutamians',p:'#1C3E8A',s:'#0e2458',a:'#E0B323',web:'kutamacollege.ac.zw',tel:'',email:'',
 hist:[['1914','Grows out of a Catholic mission station; officially St Francis Xavier’s Kutama College.'],['Early years','Among the first schools to offer high school education to African students in colonial Rhodesia.'],['2024','Enrols its first cohort of girls.']],
 sports:['Football','Athletics','Rugby','Basketball'],rival:'St. Ignatius College',legends:['Four houses: Champagnat, Chichester, Michael, Patrick'],
 lum:['Robert Mugabe, former President of Zimbabwe'],
 u:['Blue, no piping, embroidered crest','Navy with yellow & white stripes (boys); grey crested tie (girls)','White collared shirt','Grey trousers (boys); grey plaid pleated skirt (girls)','Grey socks (boys) / white socks (girls), black shoes','None listed'],
 f:{g:'m',bl:'#1C3E8A',tr:null,sh:'#fff',tie:['#14254A','#E0B323','#fff'],bo:'#8b8e93',so:'#8b8e93',shoe:'#1a1a1a',hat:null}},
{n:11,id:'falcon-college',name:'Falcon College',short:'FC',wm:'FALCON',city:'Esigodini',prov:'Matabeleland South',est:1954,motto:'Sic Itur ad Astra',mottoEn:'Thus one goes to the stars',kind:'Co-ed · Independent · Boarding',nick:'Falcons',alum:'Falconians',p:'#14254A',s:'#0b1730',a:'#7CB5E6',web:'falconcollege.com',tel:'',email:'',
 hist:[['1954','Founded on 3 February on the remains of the Bushtick Mine with 36 boys.'],['1954','Opened on 10 April by Governor-General Lord Llewellin.'],['Badge','A Lanner Falcon drawn by Jill Turner, wife of a former Headmaster; original motto Arduus ad Solem.'],['2017','First girls join; the College becomes co-educational.']],
 sports:['Rugby','Cricket','Hockey','Athletics'],rival:"Christian Brothers' College",legends:['“A school built on a hole in the ground”, as Headmaster Dougal Turner put it'],
 lum:['Add notable Falconians'],
 u:['Navy blue, no piping, Falcon crest','Falcon striped tie (navy/sky/white)','Crisp white formal shirt/blouse','Black trousers (boys); black pencil skirt/slacks (girls)','Black socks, black lace-up shoes','Optional navy wide-brimmed hat/cap'],
 f:{g:'m',bl:'#14254A',tr:null,sh:'#fff',tie:['#14254A','#7CB5E6','#fff'],bo:'#1d1d1f',so:'#1a1a1a',shoe:'#1a1a1a',hat:null}},
{n:12,id:'milton-high-school',name:'Milton High School',short:'MHS',wm:'MILTON',city:'Bulawayo',prov:'Bulawayo',est:1910,motto:'Quit Ye Like Men',mottoEn:'From 1 Corinthians 16:13',kind:'Boys · Government · Day & boarding',nick:'Miltonians',alum:'Old Miltonians',p:'#1A2B55',s:'#0f1a36',a:'#8FB3E0',web:'miltonhighschoolbyo.com',tel:'+263 29 223 1582',email:'miltonboyshigh@gmail.com',
 hist:[['1910','Founded on 25 July, named after Sir William Milton; first government boys’ school in Bulawayo.'],['1910','With Eveline, among the first state high schools in the country.'],['1972','The annual Milton Address begins.'],['Colours','Plumbago and Oxford blue.']],
 sports:['Rugby','Cricket','Athletics','Hockey'],rival:'Plumtree School',legends:['Add the school’s sporting legends'],
 lum:['Add notable Old Miltonians'],
 u:['Navy blue with Milton crest','Navy & plumbago light-blue tie','White or plumbago blue shirt','Grey long trousers','Grey socks, black shoes','Straw boater with hatband'],
 f:{g:'m',bl:'#1A2B55',tr:null,sh:'#fff',tie:['#1A2B55','#8FB3E0'],bo:'#8b8e93',so:'#8b8e93',shoe:'#1a1a1a',hat:'boater',hc:'#d9c58f',band:'#1A2B55'}},
{n:13,id:'eveline-high-school',name:'Eveline High School',short:'EHS',wm:'EVELINE',city:'Bulawayo',prov:'Bulawayo',est:1910,motto:'Upright and True',mottoEn:'Centenary theme, 2010',kind:'Girls · Government · Day & boarding',nick:'Eveline',alum:'Eveline Old Girls',p:'#73203A',s:'#4c1426',a:'#EFE3C8',web:'',tel:'',email:'',
 hist:[['1910','Founded and named after Lady Eveline Milton; pioneer government high school for girls.'],['2010','Centenary celebrated on 24 September.'],['2017','Wins Best Business Idea at the Global School Enterprise Challenge.'],['2022','Shortlisted in the top 10 for the World’s Best School Prize for Innovation.']],
 sports:['Netball','Hockey','Athletics','Swimming'],rival:'Townsend High School',legends:['Houses: Buxton, Gladstone, Selborne'],
 lum:['Add notable Eveline old girls'],
 u:['Maroon with school badge','Maroon tie','Cream/white blouse','Maroon/dark winter skirt (verify current fabric)','White socks, black shoes','Brown floppy hat'],
 f:{g:'f',bl:'#73203A',tr:null,sh:'#f3ead6',tie:['#73203A'],bo:'#3a2a2e',so:'#fff',shoe:'#1a1a1a',hat:'floppy',hc:'#6b4a2e'}},
{n:14,id:'christian-brothers-college',name:"Christian Brothers' College (CBC)",short:'CBC',wm:'CBC',city:'Bulawayo',prov:'Bulawayo',est:1953,motto:'Viriliter Age',mottoEn:'Act manfully',kind:'Boys · Catholic · Day',nick:'CBC',alum:'Old Boys of CBC',p:'#1B4D34',s:'#0f2e1f',a:'#C99A2E',web:'',tel:'',email:'',
 hist:[['1953','Founded in July by the Irish Christian Brothers, followers of Edmund Rice.'],['Crest','Celtic cross design with the congregation’s motto Facere et Docere above.'],['Campus','Six tennis courts, rugby, hockey and soccer fields, squash and basketball courts.']],
 sports:['Rugby','Water polo','Hockey','Athletics'],rival:'Falcon College',legends:['Charles Coventry, once joint holder of the ODI record score','Adrian Garvey, Springbok rugby player','Tony Johnstone, professional golfer'],
 lum:['Alexander McCall Smith, author','Charles Coventry, cricketer','Tony Johnstone, golfer','Adrian Garvey, rugby player'],
 u:['Bottle green, no piping, CBC crest','Green, gold & blue stripes (F1–4); solid black (6th)','White collared shirt','Grey long trousers','Long grey socks, black shoes','CBC hat/cap'],
 f:{g:'m',bl:'#1B4D34',tr:null,sh:'#fff',tie:['#1B4D34','#C99A2E','#1F4FB5'],bo:'#8b8e93',so:'#8b8e93',shoe:'#1a1a1a',hat:null}},
{n:15,id:'girls-college',name:"Girls' College",short:'GC',wm:'COLLEGE',city:'Bulawayo',prov:'Bulawayo',est:1983,motto:'Our Hope Is Constant in Thee',mottoEn:'Badge: red cross crosslet from Bulawayo’s arms',kind:'Girls · Independent · Day & boarding',nick:'GC',alum:'GC Old Girls',p:'#2346A8',s:'#16306f',a:'#E0313F',web:'girlscollegebulawayo.org',tel:'+263 29 2258118',email:'',
 hist:[['1982','Girls’ College Trust formed in September for a multi-racial, inter-denominational school.'],['1983','Opens in January with 75 Form One girls and six teachers under Ross Fuller.'],['1983','Forms 2 and 3 added in May.']],
 sports:['Hockey','Netball','Swimming','Tennis'],rival:'Dominican Convent, Bulawayo',legends:['Add the school’s sporting legends'],
 lum:['Novuyo Rosa Tshuma, novelist'],
 u:['Royal blue with embroidered badge','None','Candy-stripe blouse (F1–4); white blouse (6th)','Royal blue skirt or navy senior slacks','Long navy hose (winter) / white ankle socks (summer), black shoes','School hat/cap'],
 f:{g:'f',bl:'#2346A8',tr:null,sh:'stripe',tie:null,bo:'#2346A8',so:'#14254A',shoe:'#1a1a1a',hat:null}},
{n:16,id:'st-ignatius-college',name:'St. Ignatius College',short:'SIC',wm:'IGNATIUS',city:'Chishawasha',prov:'Mashonaland East',est:1962,motto:'Ignem Mittite in Terram',mottoEn:'Set the world on fire',kind:'Boys (co-ed 6th) · Jesuit · Boarding',nick:'Iggies',alum:'Old Ignatians',p:'#1C4A33',s:'#0f2e1f',a:'#D4A72C',web:'stignatiuscollege.ac.zw',tel:'',email:'',
 hist:[['1962','Founded by the Society of Jesus at Chishawasha as brother school to St Dominic’s.'],['1967','College chapel built.'],['2022','Diamond jubilee celebrated on 31 July, feast of St Ignatius.']],
 sports:['Athletics','Football','Basketball','Rugby'],rival:'Kutama College',legends:['Add the school’s sporting legends'],
 lum:['Godfrey Chidyausiku, former Chief Justice'],
 u:['Bottle green with gold/yellow piping & red/gold crest','Dark green with thin diagonal gold stripes','Crisp white collared shirt','Charcoal/dark grey trousers or pleated skirt','Grey/dark socks (boys) / white ankle socks (girls), black shoes','None listed'],
 f:{g:'m',bl:'#1C4A33',tr:'#D4A72C',sh:'#fff',tie:['#1C4A33','#D4A72C'],bo:'#45474c',so:'#3a3a3a',shoe:'#1a1a1a',hat:null}},
{n:17,id:'mutare-boys-high-school',name:"Mutare Boys' High School",short:'MBHS',wm:'MUTARE',city:'Mutare',prov:'Manicaland',est:null,estNote:'Renamed 1980',motto:'Verify locally',mottoEn:'Formerly Umtali Boys High',kind:'Boys · Government · Day & boarding',nick:'Mutare Boys',alum:'MBHS Old Boys',p:'#1E5A3A',s:'#6A1B2A',a:'#C9A227',web:'mbhs-old-boys.com',tel:'',email:'',
 hist:[['Origins','Founded as Umtali Boys High (founding year to verify).'],['WWII','School chapel built on a hilltop in honour of old boys who died in the Second World War.'],['1980','Renamed Mutare Boys High School.'],['1983','First Black Head Boy, L. Banda.']],
 sports:['Rugby','Cricket','Athletics','Football'],rival:'Hillcrest College',legends:['Add the school’s sporting legends'],
 lum:['Add notable MBHS old boys'],
 u:['Green/maroon heritage (verify current winter blazer)','Green school tie','Verify locally','Verify locally','Brown/black shoes','Verify locally'],
 f:{g:'m',bl:'#1E5A3A',tr:null,sh:'#fff',tie:['#1E5A3A','#C9A227'],bo:'#8b8e93',so:'#8b8e93',shoe:'#5b3a22',hat:null}},
{n:18,id:'thornhill-high-school',name:'Thornhill High School',short:'THS',wm:'THORNHILL',city:'Gweru',prov:'Midlands',est:1955,motto:'Per Spinas ad Culmina',mottoEn:'Through the thorns to the summit',kind:'Co-ed · Government · Day & boarding',nick:'Thornhill',alum:'Old Thornhillians',p:'#D49A1E',s:'#151517',a:'#151517',web:'thornhillhigh.neocities.org',tel:'+263 54 232012',email:'',
 hist:[['1955','Opens in January on the air force base at Gwelo.'],['1958','Moves to its present site in Gweru.'],['Motto','Coined by Frank Taylor, a pun on “Thornhill” after the RAF’s Per Ardua ad Astra.'],['1972','Named the country’s first Agricultural High School.']],
 sports:['Hockey','Cricket','Rugby','Volleyball','Netball','Football'],rival:'Chaplin High School',legends:['Add the school’s sporting legends'],
 lum:['Add notable Old Thornhillians'],
 u:['Gold/amber with black piping & T.H.S. crest','Solid black with gold T.H.S. crest','White collared shirt','Mid-grey trousers/skirt (historically)','Black shoes','Verify locally'],
 f:{g:'m',bl:'#D49A1E',tr:'#151517',sh:'#fff',tie:['#151517'],bo:'#8b8e93',so:'#3a3a3a',shoe:'#1a1a1a',hat:null}},
{n:19,id:'gokomere-high-school',name:'Gokomere High School',short:'GOK',wm:'GOKOMERE',city:'Masvingo',prov:'Masvingo',est:1898,motto:'Vincere Caritate',mottoEn:'Conquer with love',kind:'Co-ed · Catholic mission · Boarding',nick:'Gokomere',alum:'Old Gokomereans',p:'#6D1C2C',s:'#481019',a:'#D9A520',web:'',tel:'',email:'',
 hist:[['1898','Founded in July as a centre for vocational training and Sunday School.'],['1910','Secondary education begins under the Jesuit Fathers.'],['1940','The Bethlehem missionaries take over.'],['2016','Wins the Masvingo Diocesan choir title.']],
 sports:['Athletics','Football','Basketball','Choir'],rival:'Mukaro High School',legends:['Diocesan sports and choir titles'],
 lum:['Morgan Tsvangirai, former Prime Minister'],
 u:['Maroon with gold/yellow piping & gold crest','Maroon with gold & white diagonal stripes','White collared shirt','Dark charcoal/black trousers (boys); dark grey pleated skirt (girls)','Dark/black socks, black shoes','Maroon wide-brimmed floppy hat'],
 f:{g:'f',bl:'#6D1C2C',tr:'#D9A520',sh:'#fff',tie:['#6D1C2C','#D9A520','#fff'],bo:'#45474c',so:'#2a2a2a',shoe:'#1a1a1a',hat:'floppy',hc:'#6D1C2C',pleat:true}},
{n:20,id:'watershed-college',name:'Watershed College',short:'WC',wm:'WATERSHED',city:'Marondera',prov:'Mashonaland East',est:1987,motto:'Ex Arduis Florio',mottoEn:'Through hard work we prosper',kind:'Co-ed · Independent · Boarding',nick:'Shed Owls',alum:'Old Watershedians',p:'#1A2850',s:'#5d7fa6',a:'#8EC3E8',web:'watershed.ac.zw',tel:'+263 772 100483',email:'enquiries@watershed.ac.zw',
 hist:[['1987','Opens on 26 January, founded by Marondera farming families on land given by George van Niekerk.'],['Design','Built from farm bricks to sit in harmony with the land.'],['Today','The farm keeps the College supplied with fresh produce.']],
 sports:['Cricket','Rugby','Hockey','Equestrian'],rival:'Peterhouse',legends:['Ray Price, Zimbabwe cricketer','Tarisai Musakanda, Zimbabwe cricketer'],
 lum:['Ray Price, cricketer','Tarisai Musakanda, cricketer','Liam Middleton, rugby coach'],
 u:['Navy blue, no piping, gold buttons (F1–L6); cream (U6)','Navy blue with gold crest','Sky blue shirt (F1–L6); white (U6)','Beige trousers/skirt (F1–4); navy (L6–U6)','Beige/white socks & brown shoes (F1–4); black/hosiery & black shoes (6th)','White floppy hat'],
 f:{g:'m',bl:'#1A2850',tr:null,sh:'#a9d1ee',tie:['#1A2850'],bo:'#cdb894',so:'#cdb894',shoe:'#5b3a22',hat:null,btn:'#d4af37'}}
];
const U_LABELS=['Blazer & trim','Tie','Shirt / blouse','Trousers / skirt','Socks & shoes','Headwear'];
const YEAR=new Date().getFullYear();
const pad=n=>String(n).padStart(2,'0');
const hashN=s=>[...s].reduce((h,c)=>(h*31+c.charCodeAt(0))>>>0,7);
const roll=s=>1200+hashN(s.id)%4800;           // illustrative
const dias=s=>18+hashN(s.name)%22;              // illustrative %
const lum=h=>{const c=h.replace('#','');const [r,g,b]=[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255).map(v=>v<=.03928?v/12.92:((v+.055)/1.055)**2.4);return .2126*r+.7152*g+.0722*b};
const on=h=>lum(h)>.33?'#151517':'#ffffff';
const fmt=n=>n.toLocaleString('en-GB');
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

/* ---------- portraits: artifact files img/NN.jpg, else images added in this browser, else drawn figure ---------- */
const idb={db:null,open(){return new Promise(r=>{try{const q=indexedDB.open('soz',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>{this.db=q.result;r(this.db)};q.onerror=()=>r(null)}catch(e){r(null)}})},
 async all(){const db=this.db||await this.open();if(!db)return{};return new Promise(r=>{try{const out={};const tx=db.transaction('p');const st=tx.objectStore('p');const c=st.openCursor();c.onsuccess=()=>{const cur=c.result;if(cur){out[cur.key]=cur.value;cur.continue()}else r(out)};c.onerror=()=>r({})}catch(e){r({})}})},
 async put(k,v){const db=this.db||await this.open();if(!db)return;try{db.transaction('p','readwrite').objectStore('p').put(v,k)}catch(e){}},
 async clear(){const db=this.db||await this.open();if(!db)return;try{db.transaction('p','readwrite').objectStore('p').clear()}catch(e){}}};

function usePortraits(){
  const [map,setMap]=useState({});
  useEffect(()=>{let live=true;
    const probe=n=>{const im=new Image();const src=`img/${pad(n)}.jpg`;im.onload=()=>{if(!live)return;setMap(m=>m[n]?m:{...m,[n]:src});if(n===1)S.slice(1).forEach(s=>probe(s.n))};im.src=src};probe(1);
    idb.all().then(all=>{if(!live)return;const add={};for(const k in all){add[k]=URL.createObjectURL(all[k])}setMap(m=>({...add,...m}))});
    return()=>{live=false}},[]);
  const addFiles=async files=>{let hit=0;const add={};
    for(const f of files){const m=f.name.match(/^(\d{1,2})/);const n=m?+m[1]:0;if(n>=1&&n<=20&&/^image\//.test(f.type)){await idb.put(n,f);add[n]=URL.createObjectURL(f);hit++}}
    setMap(m=>({...m,...add}));return hit};
  const reset=async()=>{await idb.clear();setMap({})};
  return {map,addFiles,reset};
}

/* ---------- drawn uniform figure (fallback until portraits are added) ---------- */
function Figure({s,className=''}){
  const f=s.f,F=f.g==='f',skin='#6a4429',hair='#1b1210';
  const sw=F?44:50, L=100-sw, R=100+sw;
  const tie=f.tie, tid='t'+s.n, sid='sh'+s.n;
  const shirt=f.sh==='stripe'?`url(#${sid})`:f.sh;
  const trimS=f.tr?{stroke:f.tr,strokeWidth:3}:{stroke:'rgba(0,0,0,.18)',strokeWidth:1};
  return html`<svg viewBox="0 0 200 520" class=${className} role="img" aria-label=${`Illustrated ${s.name} uniform`}>
    <defs>
      ${tie&&html`<pattern id=${tid} width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(40)"><rect width="12" height="12" fill=${tie[0]}/>${tie[1]&&html`<rect width="12" height="3" fill=${tie[1]}/>`}${tie[2]&&html`<rect y="6" width="12" height="1.5" fill=${tie[2]}/>`}</pattern>`}
      <pattern id=${sid} width="6" height="6" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#fff"/><rect width="3" height="6" fill="#E0313F"/></pattern>
      ${f.tartan&&html`<pattern id=${'tt'+s.n} width="16" height="16" patternUnits="userSpaceOnUse"><rect width="16" height="16" fill=${f.bo}/><rect width="16" height="4" y="6" fill="rgba(0,0,0,.25)"/><rect width="4" height="16" x="6" fill="rgba(0,0,0,.25)"/><rect width="16" height="1" y="13" fill="rgba(255,255,255,.25)"/></pattern>`}
    </defs>
    <ellipse cx="100" cy="500" rx="62" ry="9" fill="rgba(0,0,0,.12)"/>
    ${/* legs */''}
    ${F?html`
      <rect x="80" y="330" width="15" height="140" rx="7" fill=${skin}/><rect x="105" y="330" width="15" height="140" rx="7" fill=${skin}/>
      <rect x="79" y="${f.so==='#fff'?446:400}" width="17" height="${f.so==='#fff'?28:74}" rx="6" fill=${f.so}/><rect x="104" y="${f.so==='#fff'?446:400}" width="17" height="${f.so==='#fff'?28:74}" rx="6" fill=${f.so}/>
      <path d="M62 262 L138 262 L156 352 L44 352 Z" fill=${f.tartan?`url(#tt${s.n})`:f.bo}/>
      ${f.pleat&&[0,1,2,3,4,5].map(i=>html`<line key=${i} x1=${74+i*10.4} y1="264" x2=${58+i*16.8} y2="350" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>`)}
    `:html`
      <path d="M66 262 L99 262 L97 474 L74 474 Z" fill=${f.bo}/><path d="M101 262 L134 262 L126 474 L103 474 Z" fill=${f.bo}/>
      <line x1="83" y1="280" x2="85" y2="470" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/><line x1="117" y1="280" x2="115" y2="470" stroke="rgba(0,0,0,.12)" stroke-width="1.5"/>
      <rect x="74" y="462" width="23" height="12" fill=${f.so}/><rect x="103" y="462" width="23" height="12" fill=${f.so}/>
    `}
    <ellipse cx=${F?86:84} cy="480" rx="17" ry="8" fill=${f.shoe}/><ellipse cx=${F?114:116} cy="480" rx="17" ry="8" fill=${f.shoe}/>
    ${/* arms */''}
    <path d=${`M${L+2} 112 Q${L-14} 180 ${L-8} 262 L${L+10} 264 Q${L+12} 190 ${L+22} 130 Z`} fill=${f.bl} ...${trimS} />
    <path d=${`M${R-2} 112 Q${R+14} 180 ${R+8} 262 L${R-10} 264 Q${R-12} 190 ${R-22} 130 Z`} fill=${f.bl} ...${trimS} />
    <circle cx=${L+1} cy="272" r="9" fill=${skin}/><circle cx=${R-1} cy="272" r="9" fill=${skin}/>
    ${/* neck + shirt */''}
    <rect x="91" y="76" width="18" height="26" rx="6" fill=${skin}/>
    <path d="M80 100 L120 100 L112 200 L88 200 Z" fill=${shirt}/>
    ${tie&&html`<path d="M96 104 L104 104 L107 112 L110 196 L100 210 L90 196 L93 112 Z" fill=${`url(#${tid})`}/>`}
    <path d="M86 100 L100 116 L114 100" fill="none" stroke="rgba(0,0,0,.15)" stroke-width="1.5"/>
    ${/* blazer */''}
    <path d=${`M${L+2} 108 Q100 92 ${R-2} 108 L${R-8} 272 L${L+8} 272 Z M88 102 L100 210 L112 102 Z`} fill-rule="evenodd" fill=${f.bl}/>
    <path d=${`M86 101 L100 212 M114 101 L100 212`} stroke=${f.tr||'rgba(0,0,0,.25)'} stroke-width=${f.tr?3:1.5} fill="none"/>
    <path d=${`M86 101 L78 150 L92 160 M114 101 L122 150 L108 160`} stroke="rgba(0,0,0,.2)" stroke-width="1.5" fill="none"/>
    ${f.tr&&html`<path d=${`M${L+8} 272 L${R-8} 272`} stroke=${f.tr} stroke-width="3"/>`}
    <rect x="114" y="150" width="24" height="5" fill="rgba(0,0,0,.15)"/>
    <path d="M120 128 h14 v10 q-7 9 -7 9 q0 0 -7 -9z" fill=${s.a} stroke=${s.p} stroke-width="1.2"/>
    <rect x="64" y="228" width="26" height="5" fill="rgba(0,0,0,.15)"/><rect x="110" y="228" width="26" height="5" fill="rgba(0,0,0,.15)"/>
    ${[214,238].map(y=>html`<circle key=${y} cx="103" cy=${y} r="3" fill=${f.btn||'rgba(0,0,0,.35)'}/>`)}
    ${/* head */''}
    <ellipse cx="100" cy="56" rx="24" ry="28" fill=${skin}/>
    ${F?html`<path d="M74 54 Q74 22 100 22 Q126 22 126 54 Q120 36 100 36 Q80 36 74 54Z" fill=${hair}/><circle cx="100" cy="22" r="11" fill=${hair}/>`
       :html`<path d="M77 50 Q78 26 100 26 Q122 26 123 50 Q116 38 100 38 Q84 38 77 50Z" fill=${hair}/>`}
    <circle cx="91" cy="58" r="2" fill="#1a1a1a"/><circle cx="109" cy="58" r="2" fill="#1a1a1a"/><path d="M93 70 Q100 74 107 70" stroke="#2a1a12" stroke-width="1.6" fill="none"/>
    ${f.hat==='cap'&&html`<path d="M76 40 Q78 18 100 18 Q122 18 124 40 Z" fill=${f.hc}/><path d="M100 40 L134 44 Q120 48 100 44Z" fill=${f.hc}/><path d="M76 40 L124 40" stroke=${s.a} stroke-width="2"/>`}
    ${f.hat==='floppy'&&html`<ellipse cx="100" cy="36" rx="46" ry="9" fill=${f.hc}/><path d="M78 36 Q80 12 100 12 Q120 12 122 36Z" fill=${f.hc}/><path d="M78 30 L122 30" stroke="rgba(0,0,0,.25)" stroke-width="3"/>`}
    ${f.hat==='boater'&&html`<ellipse cx="100" cy="34" rx="40" ry="7" fill=${f.hc}/><rect x="80" y="16" width="40" height="18" rx="3" fill=${f.hc}/><rect x="80" y="26" width="40" height="6" fill=${f.band}/>`}
  </svg>`;
}

/* ---------- small pieces ---------- */
function Crest({size=56,s}){ // 4-pillar crest: School, Alumni, Network, Community
  const c1=s?s.p:'#1f2a44',c2=s?s.s:'#b4232a',c3=s?s.a:'#d4a72c';
  return html`<svg width=${size} height=${size*1.15} viewBox="0 0 100 115" aria-hidden="true">
    <path d="M50 4 L94 18 V58 Q94 92 50 111 Q6 92 6 58 V18 Z" fill=${c1}/>
    <path d="M50 12 L86 24 V58 Q86 86 50 102 Q14 86 14 58 V24 Z" fill="none" stroke=${c3} stroke-width="3"/>
    ${[0,1,2,3].map(i=>html`<rect key=${i} x=${25+i*13} y="44" width="8" height="34" fill=${i%2?c3:'#fff'}/>`)}
    <path d="M20 44 L50 28 L80 44 Z" fill=${c2}/><rect x="20" y="78" width="60" height="6" fill="#fff"/>
  </svg>`;
}
const Badge=({children,cls=''})=>html`<span class=${'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[13px] font-semibold '+cls}>${children}</span>`;
function useEsc(fn){useEffect(()=>{const h=e=>{if(e.key==='Escape')fn()};window.addEventListener('keydown',h);return()=>window.removeEventListener('keydown',h)},[fn])}

function Modal({title,kicker,onClose,children,wide}){
  useEsc(onClose);
  const ref=useRef();useEffect(()=>{ref.current&&ref.current.focus()},[]);
  return html`<div class="backdrop" onClick=${e=>{if(e.target===e.currentTarget)onClose()}} role="presentation">
    <div class="panel" style=${wide?{maxWidth:'760px'}:null} role="dialog" aria-modal="true" aria-label=${title} tabIndex="-1" ref=${ref}>
      <div style=${{background:'var(--p)',color:'var(--onp)'}} class="px-6 pt-5 pb-5 flex items-start justify-between gap-4 sticky top-0 z-10">
        <div><p class="nar text-[14px] opacity-80 m-0">${kicker}</p><h2 class="m-0 text-[28px] leading-tight font-black">${title}</h2></div>
        <button onClick=${onClose} class="btn" style=${{background:'rgba(255,255,255,.16)',color:'inherit',minWidth:'44px',padding:'0 14px'}} aria-label="Close">✕</button>
      </div>
      <div class="p-6">${children}</div>
    </div></div>`;
}

/* ---------- modal bodies ---------- */
function HistoryBody({s}){return html`
  <p class="m-0 text-[18px] font-bold">${s.motto}</p><p class="m-0 mb-5" style=${{color:'var(--mute)'}}>${s.mottoEn}</p>
  <ol class="relative m-0 p-0 list-none" style=${{borderLeft:'3px solid var(--p)'}}>
    ${s.hist.map(([y,t],i)=>html`<li key=${i} class="pl-5 pb-5 relative"><span class="absolute -left-[9px] top-1 w-4 h-4 rounded-full" style=${{background:'var(--a)',border:'3px solid var(--p)'}}></span>
      <p class="m-0 font-black text-[20px]" style=${{color:'var(--pt)'}}>${y}</p><p class="m-0">${t}</p></li>`)}
  </ol>
  <div class="grid grid-cols-2 gap-3 mt-2 text-[15px]">
    <div class="rounded-xl p-3" style=${{border:'1px solid var(--line)'}}><p class="m-0 nar" style=${{color:'var(--mute)'}}>Known as</p><p class="m-0 font-bold">${s.nick}</p></div>
    <div class="rounded-xl p-3" style=${{border:'1px solid var(--line)'}}><p class="m-0 nar" style=${{color:'var(--mute)'}}>Alumni</p><p class="m-0 font-bold">${s.alum}</p></div>
  </div>`}

function UniformBody({s,img}){return html`
  <div class="grid sm:grid-cols-[150px_1fr] gap-5 items-start">
    <div class="rounded-2xl p-2 bg-white hidden sm:block">${img?html`<img src=${img} alt="" class="fig w-full"/>`:html`<${Figure} s=${s} className="w-full"/>`}</div>
    <ul class="m-0 p-0 list-none grid gap-2">
      ${U_LABELS.map((l,i)=>html`<li key=${l} class="rounded-xl p-3 flex gap-3 items-start" style=${{border:'1px solid var(--line)'}}>
        <span class="mt-1 w-3 h-3 rounded-full flex-none" style=${{background:[s.f.bl,(s.f.tie||[s.a])[0],s.f.sh==='stripe'?'#E0313F':s.f.sh,s.f.bo,s.f.shoe,s.f.hc||s.a][i],boxShadow:'0 0 0 1px rgba(0,0,0,.2)'}}></span>
        <div><p class="m-0 nar text-[14px]" style=${{color:'var(--mute)'}}>${l}</p><p class="m-0 font-semibold">${s.u[i]}</p></div></li>`)}
    </ul>
  </div>
  <p class="text-[13px] mt-4 mb-0" style=${{color:'var(--mute)'}}>From the 20-school uniform catalogue. Items marked “verify locally” still need checking with the school.</p>`}

function SportsBody({s}){return html`
  <div class="flex flex-wrap gap-2 mb-5">${s.sports.map(x=>html`<${Badge} key=${x} cls="text-[15px]"><span style=${{background:'var(--p)',color:'var(--onp)'}} class="rounded-full px-3 py-1.5">${x}</span><//>`)}</div>
  <div class="rounded-2xl p-4 mb-4" style=${{background:'color-mix(in srgb,var(--p) 10%,transparent)'}}>
    <p class="m-0 nar" style=${{color:'var(--mute)'}}>Fiercest rivalry</p><p class="m-0 text-[20px] font-black">${s.short} vs ${s.rival}</p></div>
  <p class="m-0 nar mb-2" style=${{color:'var(--mute)'}}>Sporting legends & highlights</p>
  <ul class="m-0 pl-5 grid gap-1">${s.legends.map(x=>html`<li key=${x}>${x}</li>`)}</ul>
  <p class="text-[13px] mt-4 mb-0" style=${{color:'var(--mute)'}}>${SPORT_NOTE}</p>`}

function AlumniBody({s,onJoined}){
  const key='soz-roll-'+s.id;
  const [list,setList]=useState(()=>store.get(key,[]));
  const [done,setDone]=useState(null);
  const submit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const ref=`RC-${s.short}-${String(Date.now()%100000).padStart(5,'0')}`;const next=[{...d,t:Date.now(),ref,status:'pending'},...list];setList(next);store.set(key,next);setDone(d.name);onJoined&&onJoined();e.target.reset();
    const text=`Schools of Zimbabwe - Roll Call verification\nRef: ${ref}\nSchool: ${s.name}\nName: ${d.name}\nClass of: ${d.year}\nContact: ${d.contact}\nCity now: ${d.where||'-'}\nBusiness: ${d.biz||'-'}\n\nPlease verify this alumni registration.`;
    openSheet({kind:'wa',title:s.name+' · Roll Call',text,url:`https://wa.me/${ADMIN_WA}?text=${encodeURIComponent(text)}`})};
  const biz=list.filter(x=>x.biz);
  return html`
  ${(()=>{const mine=AL.filter(a=>a.s.includes(s.n));return html`<button class="w-full text-left rounded-2xl p-3 mb-5 flex items-center gap-3" style=${{background:'color-mix(in srgb,var(--ink) 10%,transparent)'}} onClick=${()=>{location.hash='alumni--'+s.id}}>
    <span class="flex">${mine.slice(0,4).map((a,i)=>html`<img key=${a.id} src=${a.img} alt="" class="w-10 h-10 rounded-full object-cover bg-white" style=${{marginLeft:i?'-10px':0,boxShadow:'0 0 0 2px var(--p)'}}/>`)}</span>
    <span class="flex-1"><b class="block">Alumni directory</b><small style=${{color:'var(--mute)'}}>${mine.length} sample profiles from ${s.short}</small></span><${Ic} n="arrow" size=${16} sw=${2.4}/></button>`})()}
  <p class="m-0 nar mb-2" style=${{color:'var(--mute)'}}>Luminaries · ${s.alum}</p>
  <ul class="m-0 p-0 list-none grid gap-2 mb-6">${s.lum.map(x=>{const [n,r]=x.split(', ');if(/^Add /.test(x))return html`<li key=${x} class="rounded-xl p-3 text-[15px]" style=${{border:'1px dashed var(--line)',color:'var(--mute)'}}>${x}. Know one? Tell us through the Roll Call below.</li>`;return html`<li key=${x} class="flex items-center gap-3 rounded-xl p-3" style=${{border:'1px solid var(--line)'}}>
     <span class="w-10 h-10 rounded-full grid place-items-center font-black flex-none" style=${{background:'var(--p)',color:'var(--onp)'}}>${n.split(' ').map(w=>w[0]).slice(0,2).join('')}</span>
     <div><p class="m-0 font-bold">${n}</p>${r&&html`<p class="m-0 text-[14px]" style=${{color:'var(--mute)'}}>${r}</p>`}</div></li>`})}</ul>
  <div class="rounded-2xl p-4" style=${{background:'color-mix(in srgb,var(--p) 9%,transparent)'}}>
    <h3 class="m-0 text-[22px] font-black">Join the Roll Call</h3>
    <p class="mt-1 mb-3 text-[15px]" style=${{color:'var(--mute)'}}>Add your name, class year and, if you run one, your business for the alumni showcase.</p>
    ${done&&html`<p class="rounded-xl p-3 mb-3 font-semibold" style=${{background:'var(--p)',color:'var(--onp)'}} role="status">Thanks, ${done}. Send your entry to the alumni admin on WhatsApp to be verified.</p>`}
    <form onSubmit=${submit} class="grid sm:grid-cols-2 gap-3">
      <label class="field"><span>Full name</span><input name="name" required autocomplete="name"/></label>
      <label class="field"><span>Class of</span><input name="year" required inputmode="numeric" pattern="(19|20)[0-9]{2}" placeholder="e.g. 2004"/></label>
      <label class="field"><span>Email or WhatsApp</span><input name="contact" required/></label>
      <label class="field"><span>City now</span><input name="where" placeholder="Harare, London, Toronto…"/></label>
      <label class="field sm:col-span-2"><span>Your business (optional)</span><input name="biz" placeholder="Name · what you do"/></label>
      <div class="sm:col-span-2"><button class="btn btn-p">Register and send for verification</button></div>
    </form>
  </div>
  <p class="m-0 nar mt-6 mb-2" style=${{color:'var(--mute)'}}>Alumni business showcase</p>
  ${biz.length?html`<div class="grid sm:grid-cols-2 gap-2">${biz.map(b=>html`<div key=${b.t} class="rounded-xl p-3" style=${{border:'1px solid var(--line)'}}><p class="m-0 font-bold">${b.biz}</p><p class="m-0 text-[14px]" style=${{color:'var(--mute)'}}>${b.name} · Class of ${b.year}${b.where?' · '+b.where:''}${b.status==='pending'?' · pending verification':''}</p></div>`)}</div>`
   :html`<p class="m-0" style=${{color:'var(--mute)'}}>No businesses listed yet. Add yours above and it appears here.</p>`}`;
}

const news=s=>[
  {tag:'Reunion',t:`${s.alum} grand reunion weekend`,d:`Classes ending in 6 and 1 gather on campus. Tours, a heritage walk and a dinner in ${s.city}.`,when:'March '+(YEAR+1)},
  {tag:'Xpo',t:`${s.short} Alumni Business Xpo opens for exhibitors`,d:`Old ${s.nick==='Rams'?'Johannians':'students'} who run businesses can book a stand at the Schools of Zimbabwe Xpo.`,when:'May '+(YEAR+1)},
  {tag:'School',t:`${s.name} term calendar published`,d:'Term dates, open days and sports fixtures for the new year are now out.',when:'January '+(YEAR+1)}
];
function NewsBody({s}){return html`
  <div class="grid gap-3">${news(s).map((n,i)=>html`<article key=${i} class="rounded-2xl overflow-hidden" style=${{border:'1px solid var(--line)'}}>
    <div class="flex"><div class="w-2 flex-none" style=${{background:i===1?'var(--a)':'var(--p)'}}></div>
    <div class="p-4"><div class="flex gap-2 items-center mb-1"><${Badge} cls=""><span style=${{color:'var(--pt)'}} class="font-black">${n.tag}</span><//><span class="text-[14px]" style=${{color:'var(--mute)'}}>${n.when}</span></div>
      <h3 class="m-0 text-[19px] font-black leading-snug">${n.t}</h3><p class="m-0 mt-1">${n.d}</p></div></div></article>`)}</div>
  <p class="text-[13px] mt-4 mb-0" style=${{color:'var(--mute)'}}>Sample updates. Connect the school’s news feed to replace them.</p>`}

function TourBody({s,onClose}){
  const [sent,setSent]=useState(null);const [copied,setCopied]=useState(false);
  const today=new Date();const min=`${today.getFullYear()}-${pad(today.getMonth()+1)}-${pad(today.getDate())}`;
  const submit=e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.target));const ref=`SOZ-${s.short}-${(Date.now()%100000).toString().padStart(5,'0')}`;const all=store.get('soz-tours',[]);all.unshift({...d,ref,school:s.id});store.set('soz-tours',all);setSent({...d,ref})};
  if(sent){const txt=`Tour request ${sent.ref}\nSchool: ${s.name}\nName: ${sent.name}\nContact: ${sent.contact}\nVisitor: ${sent.type}\nDate: ${sent.date}\nGroup size: ${sent.size}\nNotes: ${sent.notes||'-'}`;
    return html`<div class="text-center py-2">
      <div class="mx-auto w-16 h-16 rounded-full grid place-items-center text-[30px] font-black mb-3" style=${{background:'var(--p)',color:'var(--onp)'}}>✓</div>
      <h3 class="m-0 text-[24px] font-black">Tour request ready</h3>
      <p class="mt-1" style=${{color:'var(--mute)'}}>Reference <b style=${{color:'var(--ink)'}}>${sent.ref}</b> · ${sent.type} · ${new Date(sent.date+'T12:00').toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'long'})} · ${sent.size} ${+sent.size===1?'visitor':'visitors'}</p>
      <pre class="text-left text-[14px] rounded-xl p-3 whitespace-pre-wrap" style=${{background:'var(--bg)',border:'1px solid var(--line)'}}>${txt}</pre>
      <p class="text-[14px]" style=${{color:'var(--mute)'}}>Saved in this browser. Copy it and send it to the school${s.email?' at '+s.email:s.tel?' on '+s.tel:''} to confirm your slot.</p>
      <div class="flex gap-2 justify-center flex-wrap">
        <button class="btn btn-p" onClick=${()=>{navigator.clipboard.writeText(txt).then(()=>setCopied(true)).catch(()=>setCopied(false))}}>${copied?'Copied':'Copy request'}</button>
        <button class="btn btn-o" onClick=${onClose}>Done</button></div></div>`}
  return html`<form onSubmit=${submit} class="grid sm:grid-cols-2 gap-3">
    <label class="field sm:col-span-2"><span>Full name</span><input name="name" required autocomplete="name"/></label>
    <label class="field"><span>Email or WhatsApp</span><input name="contact" required/></label>
    <label class="field"><span>Visitor type</span><select name="type" required>${['Alumni','Prospective Parent','Diaspora Visitor','Corporate Partner'].map(x=>html`<option key=${x}>${x}</option>`)}</select></label>
    <label class="field"><span>Preferred date</span><input type="date" name="date" min=${min} required/></label>
    <label class="field"><span>Group size</span><input type="number" name="size" min="1" max="60" defaultValue="2" required/></label>
    <label class="field sm:col-span-2"><span>Notes</span><textarea name="notes" rows="3" placeholder="Boarding houses, sports facilities, accessibility needs…"></textarea></label>
    <div class="sm:col-span-2 flex gap-2 flex-wrap"><button class="btn btn-p">Request tour</button><button type="button" class="btn btn-o" onClick=${onClose}>Cancel</button></div>
  </form>`;
}

function PortraitBody({count,addFiles,reset}){
  const [msg,setMsg]=useState('');const inp=useRef();
  const go=async files=>{const n=await addFiles([...files]);setMsg(n?`Added ${n} portrait${n>1?'s':''}.`:'No files matched. Names should start with 01 to 20.')};
  return html`<p class="mt-0">Add the 20 studio portraits from the <b>Schools of Zimbabwe — Uniform Catalogue</b> Drive folder. Files are matched by their number, so <i>01 - Prince Edward School.jpg</i> goes to Prince Edward.</p>
   <div class="rounded-2xl p-6 text-center mb-3" style=${{border:'2px dashed var(--line)'}} onDragOver=${e=>e.preventDefault()} onDrop=${e=>{e.preventDefault();go(e.dataTransfer.files)}}>
     <p class="m-0 mb-3 font-bold">${count} of 20 portraits loaded</p>
     <input ref=${inp} type="file" accept="image/*" multiple class="hidden" onChange=${e=>go(e.target.files)}/>
     <button class="btn btn-p" onClick=${()=>inp.current.click()}>Choose images</button>
     <p class="m-0 mt-2 text-[14px]" style=${{color:'var(--mute)'}}>or drop them here</p></div>
   ${msg&&html`<p role="status" class="font-semibold">${msg}</p>`}
   <p class="text-[14px]" style=${{color:'var(--mute)'}}>Portraits you add here stay in this browser. Until then each school shows an illustrated uniform in its catalogue colours.</p>
   <button class="btn btn-o" onClick=${async()=>{await reset();setMsg('Cleared.')}}>Clear added portraits</button>`;
}

/* ---------- dashboard shell (follows the reference UI) ---------- */
const ICONS={
  m_building:'M4 21V5l8-3v19M12 8h8v13M2 21h20M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2',
  m_users:'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75',
  m_shield:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
  m_pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0zM12 13a3 3 0 1 0 0-6 3 3 0 0 0 0 6',
  m_wifi:'M5 12.55a11 11 0 0 1 14 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0M12 20h.01',
  m_book:'M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2zM22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7z',
  m_trophy:'M6 9H4a2 2 0 0 1 0-4h2M18 9h2a2 2 0 0 0 0-4h-2M6 3h12v6a6 6 0 0 1-12 0zM12 15v4M8 22h8M9 19h6',
  m_heart:'M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 12 5.5 5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7zM8 12h2l1.5-2 2 4 1.5-2h1',
  m_battery:'M2 7h16v10H2zM22 11v2M11 8.5l-2.5 3.5h3l-2.5 3.5',
  m_award:'M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14M8.2 13.9 7 23l5-3 5 3-1.2-9.1',
  m_scale:'M12 3v18M7 21h10M3 7h18M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z',
  m_msg:'M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z',
  m_compass:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M16.2 7.8l-2.1 6.3-6.3 2.1 2.1-6.3z',
  m_food:'M3 2v7a3 3 0 0 0 6 0V2M6 2v20M21 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zM21 15v7',
  m_wallet:'M20 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15v14H5a2 2 0 0 1-2-2V5M16 14h.01',
  m_percent:'M19 5 5 19M6.5 9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5M17.5 20a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5',
  m_network:'M9 2h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM5 16v-3h14v3M12 13V8',
  m_arrow:'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20M8 12h8M12 8l4 4-4 4',
  m_msgheart:'M7.9 20A9 9 0 1 0 4 16.1L2 22zM15.8 9.2a2.5 2.5 0 0 0-3.5 0l-.3.4-.3-.4a2.5 2.5 0 1 0-3.4 3.6L12 16l3.7-3.2a2.5 2.5 0 0 0 .1-3.6',
  compare:'M3 4h5v16H3zM10 8h5v12h-5zM17 12h4v8h-4z',
  x:'M18 6 6 18M6 6l12 12',
  check:'M20 6 9 17l-5-5',
  briefcase:'M4 8h16v11H4zM9 8V5h6v3M4 13h16',
  school:'M3 10l9-5 9 5-9 5zM7 12.5V17c3 2 7 2 10 0v-4.5',
  chart:'M4 20V10M10 20V4M16 20v-7M22 20H2',
  dash:'M4 4h7v9H4zM13 4h7v5h-7zM13 11h7v9h-7zM4 15h7v5H4z',
  overview:'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  history:'M12 7v5l3 2M3.5 12a8.5 8.5 0 1 0 2.5-6M3 4v4h4',
  uniforms:'M8 3 4 6l2 4 2-1v12h8V9l2 1 2-4-4-3-2 2h-4z',
  sports:'M7 4h10v4a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M12 13v4M8 21h8M9 17h6',
  alumni:'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 3.5a4 4 0 0 1 0 7.5M22 21a7 7 0 0 0-4-6.3',
  news:'M4 5h13v14H6a2 2 0 0 1-2-2zM17 9h3v8a2 2 0 0 1-2 2M8 9h5M8 13h5M8 16h3',
  visit:'M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  grid:'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z',
  image:'M4 5h16v14H4zM4 16l5-5 4 4 3-3 4 4M15 9.5a1.5 1.5 0 1 0 0-.01',
  search:'M11 18a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-5-5',
  arrow:'M5 12h14M13 6l6 6-6 6',
  back:'M19 12H5M11 6l-6 6 6 6',
  heart:'M12 20s-8-4.6-8-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8 2.8C20 15.4 12 20 12 20z',
  star:'M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8-4.3-4.1 5.9-.9z',
  bookmark:'M6 3h12v18l-6-4-6 4z',
  list:'M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01'
};
const Ic=({n,size=22,sw=1.8})=>html`<svg width=${size} height=${size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width=${sw} stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d=${ICONS[n]}/></svg>`;
const TABS=[['overview','Overview'],['history','History'],['uniforms','Uniforms'],['sports','Sports'],['alumni','Alumni'],['news','News'],['visit','Visit']];

function Rail({tab,setTab,s,go,openPortraits,onSchools,drawer,dir}){
  return html`<aside class="rail">
    <button class="logo" onClick=${()=>go(null)} aria-label="All schools" title="All schools"><${Crest} size=${34} s=${s}/></button>
    <nav class="railnav" aria-label="School sections">
      ${s?TABS.map(([k,l])=>html`<button key=${k} class="ri" aria-current=${tab===k?'page':null} onClick=${()=>setTab(k)} title=${l} aria-label=${l}><${Ic} n=${k}/><span class="rl">${l}</span></button>`)
        :html`<button class="ri" aria-current=${dir?null:'page'} onClick=${()=>go(null)} title="All schools" aria-label="All schools"><${Ic} n="grid"/><span class="rl">Schools</span></button>`}
      <button class="ri" aria-current=${dir?'page':null} onClick=${()=>go('alumni')} title="Alumni directory" aria-label="Alumni directory"><${Ic} n="alumni"/><span class="rl">Directory</span></button>
      <button class="ri" onClick=${()=>go(s?'dashboard--'+s.id:'dashboard')} title="Insights dashboard" aria-label="Insights dashboard"><${Ic} n="dash"/><span class="rl">Insights</span></button>
      <button class="ri" onClick=${()=>go(s?'compare--'+s.id:'compare')} title="Compare schools" aria-label="Compare schools"><${Ic} n="compare"/><span class="rl">Compare</span></button>
      <span class="rsep"></span>
      ${onSchools&&html`<button class="ri" aria-pressed=${drawer} onClick=${onSchools} title="Schools list" aria-label="Schools list"><${Ic} n="list"/><span class="rl">Schools</span></button>`}
      ${s&&html`<button class="ri" onClick=${()=>go(null)} title="All schools" aria-label="All schools"><${Ic} n="grid"/><span class="rl">All</span></button>`}
      <button class="ri riph" onClick=${openPortraits} title="Uniform portraits" aria-label="Uniform portraits"><${Ic} n="image"/><span class="rl">Photos</span></button>
    </nav>
  </aside>`;
}

function SearchBox({q,setQ,onEnter}){
  return html`<label class="search cardw"><span class="sico"><${Ic} n="search" size=${18} sw=${2.2}/></span>
    <input value=${q} onInput=${e=>setQ(e.target.value)} onKeyDown=${e=>{if(e.key==='Enter')onEnter&&onEnter()}} placeholder="Search any school…" aria-label="Search schools"/></label>`;
}


/* uniform <-> crest slideshow on the white stage */
function Slides({s,img}){
  const crest=`img/c${pad(s.n)}.jpg`;
  const [ok,setOk]=useState(false);const [i,setI]=useState(0);const [hold,setHold]=useState(false);
  useEffect(()=>{const im=new Image();im.onload=()=>setOk(true);im.src=crest},[crest]);
  useEffect(()=>{if(!ok||hold)return;const t=setInterval(()=>setI(x=>1-x),4500);return()=>clearInterval(t)},[ok,hold]);
  return html`<div class="slides" onMouseEnter=${()=>setHold(true)} onMouseLeave=${()=>setHold(false)}>
    <div class=${'sfig slide'+(i===0?' on':'')} aria-hidden=${i!==0}>${img?html`<img src=${img} alt=${s.name+' uniform portrait'} class="fig figin"/>`:html`<${Figure} s=${s} className="figin h-full w-auto"/>`}</div>
    ${ok&&html`<div class=${'sfig slide crest'+(i===1?' on':'')} aria-hidden=${i!==1}><img src=${crest} alt=${s.name+' crest'} class="fig"/></div>`}
    ${ok&&html`<div class="sdots" role="tablist" aria-label="Uniform or crest">
      ${['Uniform','Crest'].map((l,k)=>html`<button key=${l} role="tab" aria-selected=${i===k} onClick=${()=>setI(k)} class="sdot">${l}</button>`)}</div>`}
  </div>`;
}

function SchoolPicks({list,cur,go,portraits,title='Schools'}){
  const box=useRef();
  useEffect(()=>{const c=box.current;const el=c&&cur&&c.querySelector(`[data-id="${cur.id}"]`);if(el){c.scrollTop=el.offsetTop-6;c.scrollLeft=el.offsetLeft-6}},[cur&&cur.id,list.length]);
  return html`<section class="cardw picks">
    <h2 class="ch"><span class="bars"><i></i><i></i><i></i></span>${title}<span class="cnt">${list.length}</span></h2>
    <div class="pickrow" ref=${box}>
      ${list.map(x=>html`<button key=${x.id} data-id=${x.id} class="pick" aria-current=${cur&&cur.id===x.id?'true':null} onClick=${()=>go(x.id)} style=${{'--pp':x.p}}>
        <span class="pimg">${portraits[x.n]?html`<img src=${portraits[x.n]} alt="" class="fig"/>`:html`<${Figure} s=${x} className="h-full mx-auto"/>`}</span>
        <span class="pcap"><b>${x.name}</b><small>${x.city} · ${x.est?'Est. '+x.est:x.estNote}</small></span>
        <span class="pdot" style=${{background:x.p,color:on(x.p)}}><${Ic} n="arrow" size=${14} sw=${2.4}/></span>
      </button>`)}
      ${!list.length&&html`<p class="m-0 p-3 text-[14px]" style=${{color:'var(--mute)'}}>No school matches.</p>`}
    </div></section>`;
}

function RollFeed(){
  const all=S.flatMap(x=>store.get('soz-roll-'+x.id,[]).map(r=>({...r,s:x}))).sort((a,b)=>b.t-a.t).slice(0,3);
  const sample=!all.length;
  const rows=sample?[{name:'Tendai M.',year:'2004',s:S[0]},{name:'Rudo K.',year:'2011',s:S[2]}]:all;
  return html`<section class="cardw p-4">
    <h2 class="ch"><span class="sq" style=${{background:'var(--a)'}}></span>Latest Roll Call</h2>
    <ul class="m-0 p-0 list-none grid gap-2 mt-2">${rows.map((r,i)=>html`<li key=${i} class="flex items-center gap-2 text-[13px]">
      <span class="w-8 h-8 rounded-full grid place-items-center font-black text-[12px] flex-none" style=${{background:r.s.p,color:on(r.s.p)}}>${r.name.split(' ').map(w=>w[0]).slice(0,2).join('')}</span>
      <span class="leading-tight"><b class="block">${r.name}</b><span style=${{color:'var(--mute)'}}>${r.s.short} · Class of ${r.year}</span></span></li>`)}</ul>
    ${sample&&html`<p class="m-0 mt-2 text-[12px]" style=${{color:'var(--mute)'}}>Sample entries until alumni sign up.</p>`}
  </section>`;
}

function ProvinceCard({prov,setProv,cls='',title='Explore provinces'}){
  return html`<section class=${'explore '+cls}>
    <h2 class="ch" style=${{color:'inherit'}}>${title}</h2>
    <div class="flex flex-wrap gap-2 mt-3">${['All',...PROVINCES].map(p=>html`<button key=${p} class="echip" aria-pressed=${prov===p} onClick=${()=>setProv(p)}>${p}</button>`)}</div>
  </section>`;
}

/* panel content per tab */
function Overview({s,setTab}){
  const blurb=s.hist[0][1];
  return html`<div class="ov">
    <p class="kick">${s.city} · ${s.prov}</p>
    <h1 class="ovt">${s.name}</h1>
    <p class="m-0 font-bold text-[17px]">${s.motto}<span class="opacity-75 font-normal"> · ${s.mottoEn}</span></p>
    <p class="mt-3 mb-0 opacity-85 max-w-[46ch]">${s.est?`Founded in ${s.est}. `:''}${blurb} ${s.kind}.</p>
    <div class="flex flex-wrap gap-2 mt-5">
      <button class="btn btn-acc" onClick=${()=>setTab('visit')}>Book a tour <${Ic} n="arrow" size=${16} sw=${2.4}/></button>
      <button class="btn btn-ghost" onClick=${()=>setTab('alumni')}>Join the Roll Call</button>
    </div>
    <dl class="ovfacts">
      <div><dt>Founded</dt><dd>${s.est||s.estNote}</dd></div>
      <div><dt>Known as</dt><dd>${s.nick}</dd></div>
      <div><dt>Alumni</dt><dd>${s.alum}</dd></div>
    </dl>
  </div>`;
}
function VisitBody({s}){
  const [open,setOpen]=useState(false);
  return html`<div>
    <dl class="m-0 grid grid-cols-[auto_1fr] gap-x-5 gap-y-2 mb-5">
      <dt class="opacity-70">Location</dt><dd class="m-0 font-semibold">${s.city}, ${s.prov}</dd>
      <dt class="opacity-70">Website</dt><dd class="m-0">${s.web?html`<a class="font-semibold underline" href=${'https://'+s.web} target="_blank" rel="noopener">${s.web}</a>`:html`<span class="opacity-70">To be confirmed</span>`}</dd>
      <dt class="opacity-70">Phone</dt><dd class="m-0 font-semibold">${s.tel||html`<span class="opacity-70 font-normal">Not yet verified</span>`}</dd>
      <dt class="opacity-70">Email</dt><dd class="m-0 font-semibold">${s.email||html`<span class="opacity-70 font-normal">Not yet verified</span>`}</dd>
    </dl>
    <h3 class="m-0 mb-3 text-[22px] font-black">Book a school tour</h3>
    <${TourBody} s=${s} onClose=${()=>setOpen(!open)}/>
    <p class="text-[13px] mt-4 mb-0 opacity-70">Check details with the school before you travel.</p>
  </div>`;
}


function useMedia(q){const [m,setM]=useState(()=>{try{return matchMedia(q).matches}catch(e){return true}});
  useEffect(()=>{let mq;try{mq=matchMedia(q)}catch(e){return}const h=()=>setM(mq.matches);mq.addEventListener('change',h);return()=>mq.removeEventListener('change',h)},[q]);return m}

/* the fact-file shape: one panel, bottom-left cut out for the Explore card, a notch on the right edge for the arrow */
function shapePath(W,H,ew,eh,g,ny){
  const R=34,r=26,nr=44,d=8,f=16;
  const cx=W+d, half=Math.sqrt(nr*nr-d*d), y1=ny-half, y2=ny+half;
  const px=y=>cx-Math.sqrt(Math.max(0,nr*nr-(y-ny)**2));
  const ex=ew+g, cy=H-eh-g;
  return [`M${R},0`,`H${W-R}`,`A${R},${R} 0 0 1 ${W},${R}`,`V${y1-f}`,`Q${W},${y1} ${px(y1+f)},${y1+f}`,
    `A${nr},${nr} 0 0 0 ${px(y2-f)},${y2-f}`,`Q${W},${y2} ${W},${y2+f}`,`V${H-R}`,`A${R},${R} 0 0 1 ${W-R},${H}`,
    `H${ex+R}`,`A${R},${R} 0 0 1 ${ex},${H-R}`,`V${cy+r}`,`A${r},${r} 0 0 0 ${ex-r},${cy}`,`H${R}`,`A${R},${R} 0 0 1 0,${cy-R}`,`V${R}`,`A${R},${R} 0 0 1 ${R},0`,'Z'].join(' ');
}
function FactShape({s,panelVars,panelInner,stageInner,explore,next,go,share}){
  const box=useRef();const [W,setW]=useState(900);const H=680;
  useEffect(()=>{const el=box.current;if(!el)return;const ro=new ResizeObserver(()=>setW(el.clientWidth-26));ro.observe(el);return()=>ro.disconnect()},[]);
  const g=16, ew=Math.round(W*.47), eh=206, ny=Math.round(H*.47), cy=H-eh-g;
  const winL=Math.round(W*.49), winR=W-70, pad=20;
  const d=shapePath(W,H,ew,eh,g,ny);
  return html`<div class="fshape" ref=${box} style=${{height:H+'px'}}>
    <svg class="fsvg" width=${W} height=${H} viewBox=${`0 0 ${W} ${H}`} aria-hidden="true">
      <defs><pattern id="ftex" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="6" fill="rgba(255,255,255,.035)"/></pattern>
        <radialGradient id="fglow" cx="85%" cy="0%" r="80%"><stop offset="0" stop-color="rgba(255,255,255,.14)"/><stop offset="1" stop-color="rgba(255,255,255,0)"/></radialGradient></defs>
      <path d=${d} fill="var(--p)"/><path d=${d} fill="url(#ftex)"/><path d=${d} fill="url(#fglow)"/>
    </svg>
    <section class="ftext" style=${{...panelVars,background:'transparent',left:'0px',top:'0px',width:winL-8+'px',height:cy+'px'}} aria-label=${s.name}>${panelInner}</section>
    <div style=${{position:'absolute',left:winL-118+'px',top:'22px',zIndex:5}}>${share}</div>
    <section class="fwin" style=${{left:winL+'px',top:pad+'px',width:winR-winL+'px',height:H-pad*2+'px'}} aria-label=${s.name+' uniform'}>${stageInner}</section>
    <div class="fexp" style=${{left:'0px',top:cy+g+'px',width:ew+'px',height:eh+'px'}}>${explore}</div>
    <button class="farrow" style=${{left:W+8-34+'px',top:ny-34+'px'}} onClick=${()=>go(next.id)} aria-label=${'Next school: '+next.name} title=${'Next: '+next.name}><${Ic} n="arrow" size=${22} sw=${2.4}/></button>
  </div>`;
}

function School({s,go,portraits,openPortraits,tab,setTab}){
  const [q,setQ]=useState('');const [prov,setProv]=useState('All');const [tick,setTick]=useState(0);void tick;
  const idx=S.indexOf(s);const next=S[(idx+1)%20],prev=S[(idx+19)%20];
  const list=S.filter(x=>(prov==='All'||x.prov===prov)&&(x.name+' '+x.city).toLowerCase().includes(q.toLowerCase()));
  const rc=roll(s)+store.get('soz-roll-'+s.id,[]).length;
  const img=portraits[s.n];
  const panelRef=useRef();
  useEffect(()=>{panelRef.current&&(panelRef.current.scrollTop=0)},[tab,s.id]);
  const B={history:HistoryBody,uniforms:UniformBody,sports:SportsBody,alumni:AlumniBody,news:NewsBody,visit:VisitBody}[tab];
  const label=(TABS.find(t=>t[0]===tab)||[])[1];
  const panelVars={background:'var(--p)',color:'var(--onp)','--ink':'var(--onp)','--mute':'color-mix(in srgb,var(--onp) 72%,transparent)','--line':'color-mix(in srgb,var(--onp) 24%,transparent)','--bg':'color-mix(in srgb,var(--onp) 9%,transparent)','--card':'transparent','--pt':'var(--a)'};
  const wide=useMedia('(min-width:1024px)');
  const [drawer,setDrawer]=useState(false);
  const pick=id=>{setDrawer(false);go(id)};
  useEsc(useCallback(()=>setDrawer(false),[]));
  const panelInner=html`<div class="pscroll" ref=${panelRef}>
            ${tab==='overview'?html`<${Overview} s=${s} setTab=${setTab}/>`:html`<div key=${tab} class="enter">
              <p class="kick">${s.name}</p><h2 class="m-0 mb-4 text-[34px] leading-tight font-black uppercase tracking-tight">${label}</h2>
              <${B} s=${s} img=${img} onClose=${()=>setTab('overview')} onJoined=${()=>setTick(x=>x+1)}/></div>`}
          </div>`;
  const stageInner=html`
          <span class="stag"><b>${s.short}</b> · ${s.nick}</span>
          <${Slides} key=${s.id} s=${s} img=${img}/>
          <div class="spill" title="Illustrative figures">
            <span><${Ic} n="heart" size=${16}/><b>${s.est?YEAR-s.est:'—'}</b><small>years</small></span>
            <span><${Ic} n="star" size=${16}/><b>${fmt(rc)}</b><small>roll call</small></span>
            <span><${Ic} n="bookmark" size=${16}/><b>${12+hashN(s.short)%30}</b><small>tours</small></span>
          </div>`;
  return html`<div class="frame nolc enter" key=${s.id}>
    <button class="dhandle" onClick=${()=>setDrawer(true)} aria-expanded=${drawer} aria-controls="sdrawer"><${Ic} n="list" size=${16} sw=${2.2}/><span>Schools</span></button>
    ${drawer&&html`<div class="dscrim" onClick=${()=>setDrawer(false)}></div>`}
    <aside id="sdrawer" class="drawer" data-open=${drawer?'true':'false'} aria-label="Other schools" aria-hidden=${!drawer}>
      <div class="flex items-center justify-between px-1"><b class="text-[18px]">All schools</b>
        <button class="dclose" onClick=${()=>setDrawer(false)} aria-label="Close school list">✕</button></div>
      <${SearchBox} q=${q} setQ=${setQ} onEnter=${()=>list[0]&&pick(list[0].id)}/>
      <${SchoolPicks} list=${list} cur=${s} go=${pick} portraits=${portraits} title=${prov==='All'?'Schools':prov}/>
      <${RollFeed}/>
    </aside>

    <div class="ccol">
      ${wide?html`<${FactShape} share=${html`<${ShareBtn} s=${s} tab=${tab} img=${img}/>`} s=${s} panelVars=${panelVars} panelInner=${panelInner} stageInner=${stageInner} next=${next} go=${go}
          explore=${html`<${ProvinceCard} prov=${prov} setProv=${v=>{setProv(v);setDrawer(true)}} cls="h-full"/>`}/>
        <p class="m-0 -mt-2 px-2 text-[12px]" style=${{color:'var(--mute)'}}>${s.motto} · Rival: ${s.rival}. Year, Roll Call and tour counts on the stage are illustrative.</p>`
      :html`<div class="toprow">
        <section class="panel-c" style=${panelVars} aria-label=${s.name+' '+(label||'')}><div style=${{position:'absolute',right:'16px',top:'16px',zIndex:5}}><${ShareBtn} s=${s} tab=${tab} img=${img}/></div>${panelInner}</section>
        <section class="stage2" aria-label=${s.name+' uniform'}>${stageInner}
          <button class="nexta" onClick=${()=>go(next.id)} aria-label=${'Next school: '+next.name}><${Ic} n="arrow" size=${20} sw=${2.4}/></button>
          <button class="preva" onClick=${()=>go(prev.id)} aria-label=${'Previous school: '+prev.name}><${Ic} n="back" size=${18} sw=${2.4}/></button>
        </section>
      </div>
      <${ProvinceCard} prov=${prov} setProv=${setProv}/>
      <p class="m-0 px-2 text-[12px]" style=${{color:'var(--mute)'}}>Year, Roll Call and tour counts on the stage are illustrative.</p>`}
      <div class="lg:hidden"><${RollFeed}/></div>
    </div>

    <${Rail} tab=${tab} setTab=${setTab} s=${s} go=${go} openPortraits=${openPortraits} drawer=${drawer} onSchools=${()=>setDrawer(d=>!d)}/>
  </div>`;
}

function Intro({go,portraits,openPortraits}){
  const [q,setQ]=useState('');const [prov,setProv]=useState(()=>store.get('soz-prov','All'));
  useEffect(()=>store.set('soz-prov',prov),[prov]);
  const list=useMemo(()=>S.filter(s=>(prov==='All'||s.prov===prov)&&(s.name+' '+s.city+' '+s.motto).toLowerCase().includes(q.toLowerCase())),[q,prov]);
  const pillars=[['School','20 schools, one heritage'],['Alumni','A roll call across generations'],['Network','Old pupils open doors'],['Community','Reunions, Xpos and tours']];
  return html`<div class="frame enter">
    <div class="lcol">
      <${SearchBox} q=${q} setQ=${setQ} onEnter=${()=>list[0]&&go(list[0].id)}/>
      <${ProvinceCard} prov=${prov} setProv=${setProv} cls="explore-n" title="Provinces"/>
      <div class="hidden lg:block"><${RollFeed}/></div>
    </div>
    <div class="ccol">
      <section class="intro-hero">
        <div><p class="kick">Schools of Zimbabwe</p>
          <h1 class="m-0 font-black leading-[1.02] text-[40px] sm:text-[56px] tracking-tight uppercase">Heritage.<br/>Enterprise.<br/>Legacy.</h1>
          <p class="mt-4 mb-0 max-w-[52ch] opacity-80">Twenty of Zimbabwe’s great schools, each in its own uniform colours: the history, the rivalries, the old pupils and the way back through the gates.</p></div>
        <ul class="m-0 p-0 list-none grid grid-cols-2 gap-2 self-end">${pillars.map(([t,d],i)=>html`<li key=${t} class="rounded-2xl p-3" style=${{background:'rgba(255,255,255,.08)',borderTop:`4px solid ${['#d4a72c','#b4232a','#ffffff','#1f9b5f'][i]}`}}><p class="m-0 font-black">${t}</p><p class="m-0 text-[13px] opacity-75">${d}</p></li>`)}</ul>
      </section>
      <section class="cardw p-4 sm:p-5">
        <p class="m-0 mb-3 text-[14px]" style=${{color:'var(--mute)'}}>${list.length} of 20 schools${prov!=='All'?' in '+prov:''} · Roll Call counts are illustrative until alumni sign up.</p>
        <div class="grid gap-3 grid-cols-2 md:grid-cols-3 xl:grid-cols-4">
          ${list.map(s=>html`<button key=${s.id} onClick=${()=>go(s.id)} class="card-s text-left rounded-[22px] overflow-hidden flex flex-col" style=${{background:'var(--card)',border:'1px solid var(--line)'}}>
            <div class="relative h-[200px] w-full bg-white">
              
              ${portraits[s.n]?html`<img src=${portraits[s.n]} alt="" class="fig absolute inset-x-0 bottom-0 h-[94%] mx-auto object-contain"/>`:html`<${Figure} s=${s} className="absolute inset-x-0 bottom-1 h-[94%] mx-auto"/>`}
            </div>
            <div class="p-3 flex-1 flex flex-col gap-1.5" style=${{background:s.p,color:on(s.p)}}>
              <h2 class="m-0 text-[16px] font-black leading-tight">${s.name}</h2>
              <p class="m-0 text-[13px] opacity-80">${s.city} · ${s.est?'Est. '+s.est:s.estNote}</p>
              <div class="swatch mt-auto"><span style=${{flex:3,background:s.p,boxShadow:'inset 0 0 0 1px rgba(255,255,255,.35)'}}></span><span style=${{flex:2,background:s.s}}></span><span style=${{flex:1,background:s.a}}></span></div>
              <span class="text-[12px] font-bold opacity-90">Roll Call ${fmt(roll(s)+store.get('soz-roll-'+s.id,[]).length)}</span>
            </div></button>`)}
        </div>
        ${!list.length&&html`<p class="text-center py-12" style=${{color:'var(--mute)'}}>No school matches. <button class="underline" onClick=${()=>{setQ('');setProv('All')}}>Show all 20</button></p>`}
      </section>
    </div>
    <${Rail} s=${null} go=${go} openPortraits=${openPortraits}/>
  </div>`;
}


/* desktop view on a phone: the same page in a 1400px-wide frame, scaled down to fit */
const IN_DESK=(()=>{try{return window.name==='soz-desk'}catch(e){return false}})();
function DesktopView(){
  const [vw,setVw]=useState(innerWidth),[vh,setVh]=useState(innerHeight);
  const portrait=useMedia('(orientation: portrait)');
  const [hint,setHint]=useState(true);
  useEffect(()=>{const h=()=>{setVw(innerWidth);setVh(innerHeight)};addEventListener('resize',h);addEventListener('orientationchange',h);return()=>{removeEventListener('resize',h);removeEventListener('orientationchange',h)}},[]);
  const fr=useRef();
  useEffect(()=>{const h=e=>{if(e.origin!==location.origin||!fr.current||e.source!==fr.current.contentWindow)return;const m=e.data;if(m&&m.soz==='sheet'&&m.detail&&typeof m.detail.url==='string'&&(m.detail.url.startsWith('data:image/jpeg')||m.detail.url.startsWith('https://wa.me/')))window.dispatchEvent(new CustomEvent('soz-sheet',{detail:m.detail}))};addEventListener('message',h);return()=>removeEventListener('message',h)},[]);
  const W=1400,k=vw/W;
  const src=useMemo(()=>location.href.split('#')[0]+location.hash,[]);
  return html`<div class="deskov">
    <div style=${{position:'absolute',left:0,top:0,width:W+'px',height:vh/k+'px',transform:`scale(${k})`,transformOrigin:'0 0'}}>
      <iframe ref=${fr} name="soz-desk" src=${src} title="Schools of Zimbabwe" style=${{width:'100%',height:'100%',border:0,display:'block'}}></iframe>
    </div>
    ${portrait&&hint&&html`<div class="rothint" role="status">
      <svg width="34" height="34" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="7" y="2" width="10" height="16" rx="2" class="rotphone"/><path d="M4 14a8 8 0 0 0 7 7M20 10a8 8 0 0 0-7-7"/></svg>
      <span><b>Best viewed in landscape</b><br/>Turn your phone sideways to see the full interface larger.</span>
      <button class="btn" onClick=${()=>setHint(false)} aria-label="Dismiss">OK</button></div>`}
  </div>`;
}

/* ---------- share sheet: JPEG fact cards + WhatsApp hand-off ---------- */
const ADMIN_WA='263774280811';
const openSheet=detail=>{ // nested desktop frame hands the sheet to the outer page, which can save files and open links
  if(IN_DESK&&window.parent!==window){try{window.parent.postMessage({soz:'sheet',detail},location.origin);return}catch(e){}}
  window.dispatchEvent(new CustomEvent('soz-sheet',{detail}));
};
function cardLines(s,tab){
  switch(tab){
    case 'history':return s.hist.map(([y,t])=>({h:y,t}));
    case 'uniforms':return U_LABELS.map((l,i)=>({h:l,t:s.u[i]}));
    case 'sports':return [{h:'Signature sports',t:s.sports.join(' · ')},{h:'Fiercest rivalry',t:`${s.short} vs ${s.rival}`},...s.legends.map(t=>({h:'Legend & highlight',t}))];
    case 'alumni':return [{h:'Alumni',t:s.alum},...s.lum.map(x=>{const [n,r]=x.split(', ');return {h:r?n:'Luminaries',t:r||x}})];
    case 'news':return news(s).map(n=>({h:`${n.tag} · ${n.when}`,t:n.t}));
    case 'visit':return [{h:'Location',t:`${s.city}, ${s.prov}`},{h:'Website',t:s.web||'To be confirmed'},{h:'Phone',t:s.tel||'Not yet verified'},{h:'Email',t:s.email||'Not yet verified'},{h:'Tours',t:'Alumni, prospective parents, diaspora visitors and corporate partners welcome.'}];
    default:return [{h:'Motto',t:`${s.motto} · ${s.mottoEn}`},{h:'Founded',t:s.est?`${s.est} · ${YEAR-s.est} years`:s.estNote},{h:'Story',t:s.hist[0][1]},{h:'Known as',t:`${s.nick} · ${s.alum}`},{h:'School',t:s.kind}];
  }
}
const loadImg=src=>new Promise(r=>{if(!src)return r(null);const im=new Image();im.onload=()=>r(im);im.onerror=()=>r(null);im.src=src});
function wrap(ctx,text,maxW){const words=String(text).split(/\s+/);const lines=[];let cur='';for(const w of words){const t=cur?cur+' '+w:w;if(ctx.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t}if(cur)lines.push(cur);return lines}
function rr(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
async function makeCard(s,tab,imgSrc){
  const CW=1920,CH=1080,c=document.createElement('canvas');c.width=CW;c.height=CH;const x=c.getContext('2d');
  try{await Promise.all(['900 30px Archivo','800 14px Archivo','700 14px Archivo','400 14px Archivo'].map(f=>document.fonts.load(f)))}catch(e){}
  const ink=on(s.p),acc=(lum(s.a)>.85&&lum(s.p)>.4)||Math.abs(lum(s.a)-lum(s.p))<.05?ink:s.a;
  const F=(w,px)=>`${w} ${px}px Archivo, system-ui, sans-serif`;
  x.fillStyle='#ffffff';x.fillRect(0,0,CW,CH);
  // same geometry as the website's fact shape, drawn at 2x
  const K=2,W=885,H=500,g=10,ew=Math.round(W*.47),eh=150,ny=Math.round(H*.47),cy=H-eh-g,winL=Math.round(W*.49),winR=W-62,pad=14;
  x.save();x.translate(36,40);x.scale(K,K);
  const shape=new Path2D(shapePath(W,H,ew,eh,g,ny));
  x.save();x.shadowColor='rgba(0,0,0,.18)';x.shadowBlur=24;x.shadowOffsetY=10;x.fillStyle=s.p;x.fill(shape);x.restore();
  x.save();x.clip(shape);x.strokeStyle='rgba(255,255,255,.05)';x.lineWidth=1.5;for(let i=-H;i<W;i+=7){x.beginPath();x.moveTo(i,0);x.lineTo(i+H,H);x.stroke()}
  const gl=x.createRadialGradient(W*.85,0,0,W*.85,0,W*.8);gl.addColorStop(0,'rgba(255,255,255,.14)');gl.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=gl;x.fillRect(0,0,W,H);x.restore();
  // white uniform window
  const wx=winL,wy=pad,ww=winR-winL,wh=H-pad*2;rr(x,wx,wy,ww,wh,22);x.fillStyle='#fff';x.fill();
  const im=await loadImg(imgSrc);
  if(im){const k=(wh-56)/im.height;const iw=im.width*k,ih=im.height*k;x.save();rr(x,wx,wy,ww,wh,22);x.clip();x.drawImage(im,wx+(ww-iw)/2,wy+8,iw,ih);x.restore()}
  // tag + stats pill
  x.font=F(700,10);const tag=`${s.short} · ${s.nick}`;const tw=x.measureText(tag).width+20;rr(x,wx+ww-tw-12,wy+12,tw,22,11);x.fillStyle='#f2f2f2';x.fill();x.fillStyle='#151517';x.fillText(tag,wx+ww-tw-2,wy+27);
  const stats=[[s.est?String(YEAR-s.est):'—','years'],[fmt(roll(s)+store.get('soz-roll-'+s.id,[]).length),'roll call'],[String(12+hashN(s.short)%30),'tours']];
  const pw=190,ph=40,px=wx+(ww-pw)/2,py=wy+wh-ph-10;rr(x,px,py,pw,ph,13);x.fillStyle='rgba(21,21,23,.88)';x.fill();
  stats.forEach(([v,l],i)=>{const cx=px+pw/6+i*pw/3;x.textAlign='center';x.fillStyle='#fff';x.font=F(800,13);x.fillText(v,cx,py+19);x.globalAlpha=.7;x.font=F(400,8.5);x.fillText(l,cx,py+32);x.globalAlpha=1;
    if(i){x.fillStyle='rgba(255,255,255,.2)';x.fillRect(px+i*pw/3,py+8,.7,ph-16)}});x.textAlign='left';
  // arrow in the notch
  x.beginPath();x.arc(W+8,ny,30,0,Math.PI*2);x.fillStyle=s.a;x.fill();
  x.strokeStyle=on(s.a);x.lineWidth=2.4;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(W-1,ny);x.lineTo(W+17,ny);x.moveTo(W+10,ny-7);x.lineTo(W+17,ny);x.lineTo(W+10,ny+7);x.stroke();
  // text area
  const tx=30,tmax=winL-tx-22;let y=36;
  x.fillStyle=ink;x.globalAlpha=.75;x.font=F(700,10);x.fillText(`${s.city} · ${s.prov}`.toUpperCase(),tx,y);x.globalAlpha=1;y+=30;
  x.font=F(900,28);const nl=wrap(x,s.name.toUpperCase(),tmax).slice(0,2);nl.forEach(l=>{x.fillText(l,tx,y);y+=28});y+=4;
  const label=(TABS.find(t=>t[0]===tab)||['','Overview'])[1].toUpperCase();
  x.font=F(800,10);const lw=x.measureText(label).width+22;rr(x,tx,y-2,lw,20,10);x.fillStyle=s.a;x.fill();x.fillStyle=on(s.a);x.fillText(label,tx+11,y+12);y+=30;
  let more=false;const bottom=cy-6;const items=cardLines(s,tab);
  for(const L of items){x.font=F(800,9.5);const hl=wrap(x,L.h,tmax);x.font=F(400,11.5);const tl=wrap(x,L.t,tmax);
    const need=hl.length*12+tl.length*14.5+7;if(y+need>bottom){more=true;break}
    x.fillStyle=acc;x.font=F(800,9.5);hl.forEach(l=>{x.fillText(l,tx,y);y+=12});
    x.fillStyle=ink;x.font=F(400,11.5);tl.forEach(l=>{x.fillText(l,tx,y+2);y+=14.5});y+=7}
  if(more){x.fillStyle=ink;x.globalAlpha=.7;x.font=F(600,9.5);x.fillText('More in the Schools of Zimbabwe app',tx,cy-6);x.globalAlpha=1}
  // explore-style card in the cut-out corner
  const ex=0,ey=cy+g;rr(x,ex,ey,ew,eh,26);x.fillStyle=s.s;x.fill();const ons=on(s.s);
  x.fillStyle=ons;x.font=F(900,15);x.fillText('SCHOOLS OF ZIMBABWE',ex+22,ey+34);
  x.globalAlpha=.8;x.font=F(500,10.5);x.fillText('Heritage. Enterprise. Legacy.',ex+22,ey+51);x.globalAlpha=1;
  x.font=F(700,11);const ml=wrap(x,`${s.motto}`,ew-150);ml.slice(0,2).forEach((l,i)=>x.fillText(l,ex+22,ey+84+i*15));
  x.globalAlpha=.8;x.font=F(400,10);x.fillText(s.mottoEn.length>48?s.mottoEn.slice(0,46)+'…':s.mottoEn,ex+22,ey+84+Math.min(ml.length,2)*15+2);x.globalAlpha=1;
  x.font=F(600,9.5);x.globalAlpha=.75;x.fillText(s.est?`Est. ${s.est} · ${s.alum}`:s.alum,ex+22,ey+eh-20);x.globalAlpha=1;
  [s.p,s.s,s.a].forEach((col,i)=>{x.beginPath();x.arc(ex+ew-30-i*24,ey+32,9,0,Math.PI*2);x.fillStyle=col;x.fill();x.lineWidth=1.6;x.strokeStyle='rgba(255,255,255,.75)';x.stroke()});
  x.restore();
  return c.toDataURL('image/jpeg',.92);
}
const slug=t=>t.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
async function shareCard(s,tab,imgSrc){
  const url=await makeCard(s,tab,imgSrc);
  const label=(TABS.find(t=>t[0]===tab)||['','Overview'])[1];
  openSheet({kind:'image',title:`${s.name} · ${label}`,filename:`${slug(s.name)}-${slug(label)}.jpg`,url});
}
function ShareBtn({s,tab,img,cls=''}){
  const [busy,setBusy]=useState(false);
  return html`<button class=${'sharebtn '+cls} disabled=${busy} onClick=${async()=>{setBusy(true);try{await shareCard(s,tab,img)}finally{setBusy(false)}}} aria-label="Share this card as a JPEG" title="Share as JPEG">
    ${busy?html`<span class="spin"></span>`:html`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 14v5a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-5"/></svg>`}<span>Share</span></button>`;
}
const dataToBlob=u=>{const [h,b]=u.split(',');const bin=atob(b);const a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);return new Blob([a],{type:'image/jpeg'})};
function Sheet({d,onClose}){
  const [dl,setDl]=useState(undefined);const [msg,setMsg]=useState('');
  useEffect(()=>{let live=true;try{window.claude&&window.claude.use?window.claude.use('downloads').then(v=>live&&setDl(v||null)).catch(()=>live&&setDl(null)):setDl(null)}catch(e){setDl(null)}return()=>{live=false}},[]);
  const save=async()=>{if(!dl)return;setMsg('');try{const r=await dl.save({filename:d.filename,data:dataToBlob(d.url)});setMsg(r&&r.status==='delivered'?'Sent.':'Saved. Look in your downloads or the share sheet.')}catch(e){const c=e&&e.code;setMsg(c==='declined'?'Not saved.':c==='rate_limited'?'One moment, then try again.':c==='host_unavailable'?'This app can’t save files. Press and hold the image instead.':'Saving isn’t available here. Press and hold the image to save it.')}};
  return html`<${Modal} title=${d.kind==='image'?'Share card':'Send for verification'} kicker=${d.title} onClose=${onClose}>
    ${d.kind==='image'?html`<div>
      <img src=${d.url} alt=${'Fact card: '+d.title} class="w-full rounded-2xl" style=${{boxShadow:'0 10px 30px -14px rgba(0,0,0,.45)',maxHeight:'58vh',objectFit:'contain',background:'#fff'}}/>
      <div class="flex flex-wrap gap-2 mt-4">${dl&&html`<button class="btn btn-p" onClick=${save}>Save JPEG</button>`}<button class="btn btn-o" onClick=${onClose}>Close</button></div>
      ${msg&&html`<p class="m-0 mt-2 font-semibold" role="status">${msg}</p>`}
      <p class="m-0 mt-2 text-[13px]" style=${{color:'var(--mute)'}}>${dl===undefined?'Preparing…':dl?'In the Claude app, saving opens your phone’s share sheet, so you can send it straight to WhatsApp.':'Press and hold the image to save or share it.'}</p></div>`
    :html`<div>
      <p class="mt-0">Your Roll Call entry goes to the alumni admin for verification. Tap the button to open WhatsApp with your details filled in, then press send.</p>
      <pre class="text-[14px] rounded-xl p-3 whitespace-pre-wrap" style=${{background:'var(--bg)',border:'1px solid var(--line)'}}>${d.text}</pre>
      <a class="btn wa" href=${d.url} target="_blank" rel="noopener">Send to admin on WhatsApp</a>
      <p class="m-0 mt-3 text-[13px]" style=${{color:'var(--mute)'}}>Admin WhatsApp: +263 77 428 0811. Your entry shows as pending until the admin verifies it.</p></div>`}
  <//>`;
}




/* ---------- alumni directory (sample profiles) ---------- */
const AL=[{"id":"m12","name":"Brighton Mutasa","g":"m","img":"img/al/m12.jpg","s":[17,20],"y":1997,"job":"Pilot","city":"Gweru"},{"id":"w03","name":"Thandiwe Chitepo","g":"w","img":"img/al/w03.jpg","s":[6,20],"y":2008,"job":"Fashion designer","city":"Manchester"},{"id":"m09","name":"Tatenda Ndlovu","g":"m","img":"img/al/m09.jpg","s":[1,18],"y":1979,"job":"Real estate developer","city":"Mutare"},{"id":"w14","name":"Rutendo Mahlangu","g":"w","img":"img/al/w14.jpg","s":[6,19],"y":1981,"job":"Telecoms executive","city":"Bulawayo"},{"id":"w05","name":"Thandiwe Matongo","g":"w","img":"img/al/w05.jpg","s":[18,11],"y":1989,"job":"Journalist","city":"Mutare"},{"id":"m13","name":"Nkosana Banda","g":"m","img":"img/al/m13.jpg","s":[14],"y":1987,"job":"Pilot","city":"Bulawayo"},{"id":"w04","name":"Tsitsi Nyathi","g":"w","img":"img/al/w04.jpg","s":[11],"y":1982,"job":"Civil engineer","city":"Dubai"},{"id":"w01","name":"Rutendo Matongo","g":"w","img":"img/al/w01.jpg","s":[15,6],"y":2008,"job":"Commercial farmer","city":"Masvingo"},{"id":"w18","name":"Danai Mahlangu","g":"w","img":"img/al/w18.jpg","s":[9],"y":2006,"job":"Software developer","city":"Mutare"},{"id":"m19","name":"Tapiwa Tshuma","g":"m","img":"img/al/m19.jpg","s":[7,9],"y":1997,"job":"Chef and restaurateur","city":"Gweru"},{"id":"m01","name":"Farai Mangwende","g":"m","img":"img/al/m01.jpg","s":[12],"y":2012,"job":"Commercial farmer","city":"Bulawayo"},{"id":"m10","name":"Tatenda Mahlangu","g":"m","img":"img/al/m10.jpg","s":[5],"y":1984,"job":"Investment banker","city":"Toronto"},{"id":"w17","name":"Shamiso Khumalo","g":"w","img":"img/al/w17.jpg","s":[15],"y":1996,"job":"Veterinarian","city":"Victoria Falls"},{"id":"w12","name":"Chiedza Chinamasa","g":"w","img":"img/al/w12.jpg","s":[4,3],"y":1997,"job":"Pharmacist","city":"Masvingo"},{"id":"m07","name":"Tatenda Mpofu","g":"m","img":"img/al/m07.jpg","s":[17],"y":1997,"job":"Civil engineer","city":"Johannesburg"},{"id":"w06","name":"Rumbidzai Nyamayaro","g":"w","img":"img/al/w06.jpg","s":[3],"y":2005,"job":"Social entrepreneur","city":"Harare"},{"id":"w15","name":"Shamiso Chinamasa","g":"w","img":"img/al/w15.jpg","s":[3],"y":2011,"job":"Pharmacist","city":"London"},{"id":"m17","name":"Simbarashe Nyathi","g":"m","img":"img/al/m17.jpg","s":[8],"y":2006,"job":"Insurance broker","city":"Melbourne"},{"id":"m03","name":"Themba Chikore","g":"m","img":"img/al/m03.jpg","s":[7],"y":1978,"job":"Pilot","city":"Toronto"},{"id":"m02","name":"Blessing Mangwende","g":"m","img":"img/al/m02.jpg","s":[2],"y":2016,"job":"Fashion designer","city":"Harare"},{"id":"m20","name":"Tafadzwa Chitepo","g":"m","img":"img/al/m20.jpg","s":[1],"y":1984,"job":"Tourism operator","city":"Johannesburg"},{"id":"w11","name":"Tsitsi Chinamasa","g":"w","img":"img/al/w11.jpg","s":[4],"y":2003,"job":"Chef and restaurateur","city":"Dubai"},{"id":"w08","name":"Tendai Musonza","g":"w","img":"img/al/w08.jpg","s":[10],"y":1989,"job":"Journalist","city":"Toronto"},{"id":"w19","name":"Memory Moyo","g":"w","img":"img/al/w19.jpg","s":[3,6],"y":1991,"job":"Marketing director","city":"London"},{"id":"w07","name":"Rudo Matongo","g":"w","img":"img/al/w07.jpg","s":[13,9],"y":1995,"job":"Civil engineer","city":"London"},{"id":"m05","name":"Brighton Chitepo","g":"m","img":"img/al/m05.jpg","s":[9,1],"y":1987,"job":"Software developer","city":"Victoria Falls"},{"id":"w09","name":"Memory Banda","g":"w","img":"img/al/w09.jpg","s":[6],"y":1991,"job":"Mining engineer","city":"Mutare"},{"id":"w16","name":"Nokuthula Gumbo","g":"w","img":"img/al/w16.jpg","s":[4],"y":2016,"job":"University lecturer","city":"Dubai"},{"id":"m15","name":"Rufaro Makoni","g":"m","img":"img/al/m15.jpg","s":[12,10],"y":1982,"job":"Fashion designer","city":"Victoria Falls"},{"id":"w02","name":"Ruvimbo Mangwende","g":"w","img":"img/al/w02.jpg","s":[15],"y":2016,"job":"Paediatrician","city":"Cape Town"},{"id":"m04","name":"Tendai Mangwende","g":"m","img":"img/al/m04.jpg","s":[16],"y":2012,"job":"Investment banker","city":"Mutare"},{"id":"m11","name":"Tinashe Zvobgo","g":"m","img":"img/al/m11.jpg","s":[2],"y":1990,"job":"Veterinarian","city":"Toronto"},{"id":"m06","name":"Tonderai Gwatidzo","g":"m","img":"img/al/m06.jpg","s":[8],"y":2014,"job":"Paediatrician","city":"London"},{"id":"w10","name":"Kudzai Mazarura","g":"w","img":"img/al/w10.jpg","s":[19],"y":1995,"job":"Journalist","city":"Dubai"},{"id":"w20","name":"Tsitsi Chiweshe","g":"w","img":"img/al/w20.jpg","s":[13],"y":2012,"job":"Tourism operator","city":"Dallas"},{"id":"w13","name":"Rudo Chikore","g":"w","img":"img/al/w13.jpg","s":[13],"y":2008,"job":"Veterinarian","city":"Victoria Falls"},{"id":"m08","name":"Munyaradzi Hove","g":"m","img":"img/al/m08.jpg","s":[10],"y":2014,"job":"Telecoms executive","city":"Cape Town"},{"id":"m16","name":"Sibusiso Mapfumo","g":"m","img":"img/al/m16.jpg","s":[5],"y":2006,"job":"Chartered accountant","city":"Mutare"},{"id":"m18","name":"Tafadzwa Dube","g":"m","img":"img/al/m18.jpg","s":[16],"y":2014,"job":"Veterinarian","city":"Johannesburg"},{"id":"m14","name":"Tinashe Shumba","g":"m","img":"img/al/m14.jpg","s":[14],"y":1985,"job":"Secondary school teacher","city":"Johannesburg"}];
const SN=n=>S[n-1];
function AlumCard({a,focus,onOpen}){
  const sch=a.s.map(SN);const main=focus&&a.s.includes(focus.n)?focus:sch[0];
  return html`<button class="acard card-s" onClick=${()=>onOpen(a)} style=${{'--cp':main.p,'--cs':main.s}} aria-label=${a.name+', '+sch.map(x=>x.name).join(' and ')}>
    <span class="aimg">
      <span class="acrests">${sch.map(x=>html`<img key=${x.n} src=${`img/c${pad(x.n)}.jpg`} alt="" title=${x.name} class="fig"/>`)}</span>
      <img src=${a.img} alt="" class="fig aph" loading="lazy"/>
    </span>
    <span class="ainfo" style=${{background:main.p,color:on(main.p)}}>
      <b class="aname">${a.name}</b>
      <span class="ajob">${a.job}</span>
      <span class="ameta">Class of ${a.y} · ${a.city}</span>
      <span class="aschools">${sch.map(x=>html`<span key=${x.n} class="ach" style=${{background:x===main?'rgba(255,255,255,.16)':x.p,color:x===main?'inherit':on(x.p),boxShadow:x===main?'inset 0 0 0 1px rgba(255,255,255,.35)':'none'}}>${x.short}</span>`)}</span>
    </span>
  </button>`;
}

function AlumProfile({a,focus,list,setSel,go}){
  const sch=a.s.map(SN);const main=focus&&a.s.includes(focus.n)?focus:sch[0];
  const i=list.findIndex(x=>x.id===a.id);const nx=list[(i+1)%list.length]||a;
  const panelVars={background:'var(--p)',color:'var(--onp)','--ink':'var(--onp)','--mute':'color-mix(in srgb,var(--onp) 72%,transparent)','--line':'color-mix(in srgb,var(--onp) 24%,transparent)','--bg':'color-mix(in srgb,var(--onp) 9%,transparent)','--card':'transparent','--pt':'var(--a)'};
  const panelInner=html`<div class="pscroll"><div class="ov" key=${a.id}>
    <button class="btn btn-ghost self-start mb-auto inline-flex items-center gap-2 whitespace-nowrap" onClick=${()=>setSel(null)}><${Ic} n="back" size=${16} sw=${2.4}/> All alumni</button>
    <p class="kick mt-6">${main.name} · Class of ${a.y}</p>
    <h1 class="ovt">${a.name}</h1>
    <p class="m-0 font-bold text-[18px]">${a.job}<span class="opacity-75 font-normal"> · lives in ${a.city}</span></p>
    <p class="mt-3 mb-0 opacity-85 max-w-[46ch]">${sch.length>1?`Attended ${sch[0].name} and ${sch[1].name}.`:`An old pupil of ${main.name}, ${main.city}.`} Listed in the ${main.alum} Roll Call.</p>
    <div class="flex flex-wrap gap-2 mt-5">
      <button class="btn btn-acc" onClick=${()=>go(main.id)}>${main.short} fact file <${Ic} n="arrow" size=${16} sw=${2.4}/></button>
      ${sch.length>1&&html`<button class="btn btn-ghost" onClick=${()=>go(sch.find(x=>x!==main).id)}>${sch.find(x=>x!==main).short} fact file</button>`}
    </div></div></div>`;
  const stageInner=html`<div class="pcrests">${[main,...sch.filter(x=>x!==main)].map(x=>html`<img key=${x.n} src=${`img/c${pad(x.n)}.jpg`} alt=${x.name+' crest'} title=${x.name} class="fig"/>`)}</div>
    <div class="pphoto"><img key=${a.id} src=${a.img} alt=${a.name} class="fig figin"/></div>
    <div class="spill">
      <span><${Ic} n="star" size=${16}/><b>${a.y}</b><small>class</small></span>
      <span><${Ic} n="visit" size=${16}/><b>${a.city}</b><small>lives in</small></span>
      <span><${Ic} n="bookmark" size=${16}/><b>${sch.length}</b><small>${sch.length>1?'schools':'school'}</small></span>
    </div>`;
  const explore=html`<section class="explore h-full">
    <h2 class="ch" style=${{color:'inherit'}}>${sch.length>1?'Schools attended':'School'}</h2>
    <div class="grid gap-2 mt-3">${sch.map(x=>html`<button key=${x.n} class="flex items-center gap-3 rounded-2xl p-2 text-left" style=${{background:'rgba(255,255,255,.12)',color:'inherit'}} onClick=${()=>go(x.id)}>
      <img src=${`img/c${pad(x.n)}.jpg`} alt="" class="w-11 h-11 rounded-xl bg-white p-0.5 object-contain"/>
      <span class="flex-1 leading-tight"><b class="block text-[15px]">${x.name}</b><small class="opacity-80">${x.city} · ${x.est?'Est. '+x.est:x.estNote}</small></span><${Ic} n="arrow" size=${16} sw=${2.4}/></button>`)}</div>
  </section>`;
  return html`<${FactShape} s=${main} panelVars=${panelVars} panelInner=${panelInner} stageInner=${stageInner} explore=${explore} next=${{id:nx.id,name:nx.name}} go=${id=>setSel(list.find(x=>x.id===id))}
     share=${html`<span class="text-[12px] font-bold px-3 py-2 rounded-full" style=${{background:'color-mix(in srgb,var(--onp) 16%,transparent)',color:'var(--onp)'}}>${i+1} of ${list.length}</span>`}/>
   <p class="m-0 -mt-2 px-2 text-[12px]" style=${{color:'var(--mute)'}}>Sample profile for demonstration. The arrow moves to the next person in this list.</p>`;
}

function Directory({go,openPortraits,initial}){
  const [f,setF]=useState(initial||'all');const [q,setQ]=useState('');const [sel,setSel]=useState(null);
  const focus=f==='all'?null:S.find(x=>x.id===f);
  useEffect(()=>{const r=document.documentElement.style;const c=(sel&&(focus&&sel.s.includes(focus.n)?focus:SN(sel.s[0])))||focus||{p:'#1f2a44',s:'#b4232a',a:'#d4a72c'};r.setProperty('--p',c.p);r.setProperty('--s',c.s);r.setProperty('--a',c.a);r.setProperty('--onp',on(c.p));r.setProperty('--ons',on(c.s));r.setProperty('--ona',on(c.a));r.setProperty('--pt',lum(c.p)>.3?'#151517':c.p);window.scrollTo({top:0})},[f,sel]);
  const list=AL.filter(a=>(!focus||a.s.includes(focus.n))&&(a.name+' '+a.job+' '+a.city+' '+a.s.map(n=>SN(n).name).join(' ')).toLowerCase().includes(q.toLowerCase()));
  const close=useCallback(()=>setSel(null),[]);
  return html`<div class="frame nolc enter" style=${{paddingLeft:'16px',gridTemplateColumns:'260px minmax(0,1fr) 84px'}}>
    <div class="lcol">
      <${SearchBox} q=${q} setQ=${setQ}/>
      <section class="cardw p-4">
        <h2 class="ch"><span class="bars"><i></i><i></i><i></i></span>Filter by school</h2>
        <div class="dfil mt-3">
          <button class="dfo" aria-pressed=${f==='all'} onClick=${()=>setF('all')}><span class="dsw" style=${{background:'conic-gradient(#6B1A2A,#C8102E,#1D3F9A,#0B7A4B,#D49A1E,#6B1A2A)'}}></span><span>All schools</span><small>${AL.length}</small></button>
          ${S.map(x=>html`<button key=${x.id} class="dfo" aria-pressed=${f===x.id} onClick=${()=>setF(x.id)}><img src=${`img/c${pad(x.n)}.jpg`} alt="" class="dcr"/><span>${x.name}</span><small>${AL.filter(a=>a.s.includes(x.n)).length}</small></button>`)}
        </div>
      </section>
    </div>
    <div class="ccol">
      ${sel?html`<${AlumProfile} key=${sel.id} a=${sel} focus=${focus} list=${list.length?list:AL} setSel=${setSel} go=${go}/>`:html`<${React.Fragment}>
      <section class="dhero" style=${{background:focus?focus.p:'#151517',color:focus?on(focus.p):'#fff'}}>
        <div><p class="kick">Schools of Zimbabwe · Roll Call</p>
          <h1 class="m-0 font-black uppercase leading-[1] tracking-tight text-[46px]">${focus?focus.name:'Alumni directory'}</h1>
          <p class="mt-3 mb-0 opacity-80 max-w-[56ch]">${focus?`${list.length} old pupils of ${focus.name}${q?' matching “'+q+'”':''}. Some also attended another school, shown by a second crest.`:`${list.length} old pupils across 20 schools. Alumni who went to more than one school carry each crest above their portrait.`}</p></div>
        ${focus&&html`<div class="flex items-center gap-3 self-end"><img src=${`img/c${pad(focus.n)}.jpg`} alt="" class="w-20 h-20 rounded-2xl bg-white p-1 object-contain"/><button class="btn btn-acc" onClick=${()=>go(focus.id)}>Open fact file <${Ic} n="arrow" size=${16} sw=${2.4}/></button></div>`}
      </section>
      <p class="m-0 px-1 text-[13px]" style=${{color:'var(--mute)'}}>Sample profiles: names, careers and class years are randomly generated for demonstration.</p>
      <div class="agrid">${list.map(a=>html`<${AlumCard} key=${a.id} a=${a} focus=${focus} onOpen=${setSel}/>`)}</div>
      ${!list.length&&html`<p class="text-center py-12" style=${{color:'var(--mute)'}}>No alumni match. <button class="underline" onClick=${()=>{setQ('');setF('all')}}>Show everyone</button></p>`}
      <//>`}
    </div>
    <${Rail} s=${null} go=${go} openPortraits=${openPortraits} dir=${true}/>
  </div>`;
}

/* ---------- intro video preloader ---------- */
function Preloader({onEnter}){
  const [done,setDone]=useState(0);const total=S.length*2;const [ready,setReady]=useState(false);const [muted,setMuted]=useState(true);const [out,setOut]=useState(false);
  const vid=useRef();
  useEffect(()=>{let live=true,n=0;const t0=Date.now();
    const tick=()=>{n++;if(live)setDone(n);if(n>=total){const wait=Math.max(0,2200-(Date.now()-t0));setTimeout(()=>live&&setReady(true),wait)}};
    S.forEach(x=>[`img/${pad(x.n)}.jpg`,`img/c${pad(x.n)}.jpg`].forEach(src=>{const im=new Image();im.onload=im.onerror=tick;im.src=src}));
    const fb=setTimeout(()=>live&&setReady(true),9000);return()=>{live=false;clearTimeout(fb)}},[]);
  useEffect(()=>{const v=vid.current;if(v){v.muted=true;const pr=v.play();pr&&pr.catch(()=>{})}},[]);
  const enter=()=>{setOut(true);setTimeout(onEnter,650)};
  const pct=Math.round(done/total*100);
  return html`<div class=${'pre'+(out?' out':'')}>
    <video ref=${vid} class="prev" src="intro.mp4" poster="intro-poster.jpg" autoplay muted loop playsinline preload="auto"></video>
    <div class="preshade"></div>
    <div class="precontent">
      <div class="mb-4 w-fit mx-auto"><${Crest} size=${54}/></div>
      <p class="m-0 font-black tracking-tight text-[44px] leading-[1.02] text-white">SCHOOLS OF ZIMBABWE</p>
      <p class="m-0 mt-2 text-[18px] text-white/80">Heritage. Enterprise. Legacy.</p>
      ${ready?html`<button class="enterbtn" onClick=${enter} autoFocus>Click to enter</button>`
        :html`<div class="prebar" role="progressbar" aria-valuenow=${pct} aria-valuemin="0" aria-valuemax="100" aria-label="Loading"><span style=${{width:pct+'%'}}></span></div><p class="m-0 mt-2 text-[13px] text-white/70">Loading ${done} of ${total} uniforms and crests</p>`}
    </div>
    <button class="presound" onClick=${()=>{const v=vid.current;if(!v)return;v.muted=!v.muted;setMuted(v.muted);if(!v.muted){const pr=v.play();pr&&pr.catch(()=>{})}}} aria-label=${muted?'Turn sound on':'Turn sound off'}>${muted?'Sound on':'Sound off'}</button>
  </div>`;
}

/* ---------- opening daisy wheel ---------- */
function Splash({go,browse,portraits}){
  const [vw,setVw]=useState(innerWidth),[vh,setVh]=useState(innerHeight);const [hov,setHov]=useState(null);const [sel,setSel]=useState(null);
  useEsc(useCallback(()=>setSel(null),[]));
  useEffect(()=>{const h=()=>{setVw(innerWidth);setVh(innerHeight)};addEventListener('resize',h);return()=>removeEventListener('resize',h)},[]);
  const S0=Math.max(460,Math.min(vw-40,vh-130,760));
  const inner=S0*.19,ph=S0*.29,pw=S0*.092,n=S.length;
  const h=hov!=null?S[hov]:null;const P=sel!=null?S[sel]:null;
  return html`<div class="splash">
    <div class=${'wheelwrap'+(P?' held':'')} style=${{width:S0+'px',height:S0+'px'}} onClick=${e=>{if(P&&!e.target.closest('.petal,.popcard'))setSel(null)}}>
      <div class="wheel" onMouseLeave=${()=>setHov(null)}>
        ${S.map((x,i)=>{const t=i*360/n;return html`<div key=${x.id} class="petalpos" style=${{transform:`rotate(${t}deg) translateY(${-(inner+ph/2)}px)`}}>
          <button class="petal" style=${{width:pw+'px',height:ph+'px','--pc':x.p,'--pa':x.a}} onMouseEnter=${()=>setHov(i)} onFocus=${()=>setHov(i)} onBlur=${()=>setHov(null)} onClick=${()=>sel===i?go(x.id):setSel(i)} aria-pressed=${sel===i} aria-label=${sel===i?'Open '+x.name:'Show '+x.name}>
            ${portraits[x.n]?html`<img src=${portraits[x.n]} alt="" class="fig"/>`:html`<${Figure} s=${x} className="h-full w-auto mx-auto"/>`}
            <span class="tipw" style=${{transform:`rotate(${-t}deg)`}}><span class="cs"><span class="tip" style=${{background:x.p,color:on(x.p)}}>${x.name}</span></span></span>
          </button></div>`})}
      </div>
      <div class="hub" style=${{width:inner*2.15+'px',height:inner*2.15+'px'}}>
        ${h?html`<div key=${h.id} class="enter text-center px-3">
            <div class="mx-auto mb-2 w-10 h-10 rounded-full flex overflow-hidden" style=${{boxShadow:'0 0 0 2px #fff,0 0 0 3px rgba(0,0,0,.12)'}}><span class="flex-1" style=${{background:h.p}}></span><span class="flex-1" style=${{background:h.s}}></span><span class="flex-1" style=${{background:h.a}}></span></div>
            <p class="m-0 font-black leading-tight" style=${{fontSize:Math.max(16,inner*.15)+'px',color:lum(h.p)>.3?'#151517':h.p}}>${h.name}</p>
            <p class="m-0 text-[13px]" style=${{color:'#6b6d73'}}>${h.city} · ${h.est?'Est. '+h.est:h.estNote}</p></div>`
          :html`<div class="text-center px-3"><div class="mx-auto mb-2 w-fit"><${Crest} size=${Math.max(34,inner*.24)}/></div>
            <p class="m-0 font-black leading-[1.02] tracking-tight" style=${{fontSize:Math.max(16,inner*.15)+'px'}}>SCHOOLS OF<br/>ZIMBABWE</p>
            <p class="m-0 mt-1 text-[13px]" style=${{color:'#6b6d73'}}>Tap a uniform to choose your school</p></div>`}
      </div>
    ${P&&html`<div class="popwrap"><div key=${P.id} class="popcard" style=${{width:S0*.52+'px',height:Math.min(S0*.96,vh-40)+'px','--pc':P.p}} role="dialog" aria-label=${P.name}>
        <button class="popx" onClick=${()=>setSel(null)} aria-label="Close">✕</button>
        <div class="popimg">${portraits[P.n]?html`<img src=${portraits[P.n]} alt=${P.name+' uniform'} class="fig"/>`:html`<${Figure} s=${P} className="h-full w-auto mx-auto"/>`}</div>
        <div class="popfoot" style=${{background:P.p,color:on(P.p)}}>
          <p class="m-0 font-black leading-tight" style=${{fontSize:Math.max(18,S0*.032)+'px'}}>${P.name}</p>
          <p class="m-0 text-[13px] opacity-80">${P.city} · ${P.est?'Est. '+P.est:P.estNote} · ${P.nick}</p>
          <button class="popgo" style=${{background:P.a,color:on(P.a)}} onClick=${()=>go(P.id)}>Open fact file <${Ic} n="arrow" size=${16} sw=${2.4}/></button>
        </div></div></div>`}
    </div>
    <button class="browse" onClick=${browse}>Browse all schools</button>
  </div>`;
}


/* ---------- insights dashboard (randomised demo data, open to all) ---------- */
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const rng=seed=>{let a=seed>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
const BP=['Msasa','Baobab','Zambezi','Kopje','Mopane','Jacaranda','Chimanimani','Nyanga','Kariba','Hwange','Matobo','Mukuvisi','Save','Limpopo','Gonarezhou','Shangani','Mazowe','Runde'];
const BS=[['Logistics','Transport'],['Solar','Energy'],['Foods','Agriculture'],['Capital','Finance'],['Studios','Creative'],['Engineering','Construction'],['Health','Healthcare'],['Farms','Agriculture'],['Tech','Technology'],['Tours','Tourism'],['Build','Construction'],['Media','Creative'],['Pharma','Healthcare'],['Ventures','Finance'],['Digital','Technology'],['Lodges','Tourism']];
const FN=['Tendai','Rudo','Farai','Chipo','Tinashe','Nyasha','Sipho','Thandiwe','Kuda','Tariro','Simba','Rutendo','Themba','Vimbai','Tapiwa','Zanele','Fungai','Lwazi'];
const LN=['Moyo','Ncube','Sibanda','Dube','Mpofu','Ndlovu','Chikore','Mutasa','Makoni','Hove','Shumba','Khumalo','Tshuma','Nkomo','Banda','Gumbo','Mlambo','Zvobgo'];
const DASH={};
function dash(s){
  if(DASH[s.id])return DASH[s.id];
  const r=rng(hashN(s.id+'insights'));const ri=(a,b)=>Math.round(a+r()*(b-a));const pick=a=>a[Math.floor(r()*a.length)];
  const k=.45+r()*1.5;
  const sign=MON.map((m,i)=>Math.round((ri(18,55)+i*ri(2,6))*k));
  const don=MON.map((m,i)=>Math.round((ri(3,14)*1000+i*ri(150,900))*k));
  const tours=MON.map(()=>ri(2,24));
  const used=new Set();
  const biz=Array.from({length:10},()=>{let b;do{const [suf,sec]=pick(BS);b={name:pick(BP)+' '+suf,sector:sec}}while(used.has(b.name));used.add(b.name);
    return{...b,owner:pick(FN)+' '+pick(LN),cls:ri(1984,2015),rev:ri(40,2400)*1000,staff:ri(3,180),growth:ri(-8,38)}}).sort((a,b)=>b.rev-a.rev);
  const secs={};biz.forEach(b=>secs[b.sector]=(secs[b.sector]||0)+b.rev);
  let po=ri(74,88),pa=ri(78,92);const cl=v=>Math.max(68,Math.min(99,v));
  const pass=[2019,2020,2021,2022,2023,2024,2025,2026].map(y=>{po=cl(po+ri(-3,4));pa=cl(pa+ri(-3,4));return{y,o:po,a:pa}});
  const sport=s.sports.slice(0,4).map(n=>({n,w:ri(4,14),d:ri(0,4),l:ri(1,8)}));
  const dias=[['Zimbabwe',ri(1600,3200)],...[['South Africa',ri(220,900)],['United Kingdom',ri(150,800)],['United States',ri(80,500)],['Australia',ri(40,300)],['Canada',ri(30,250)]].sort((a,b)=>b[1]-a[1])];
  const forms=['Form 1','Form 2','Form 3','Form 4','Lower 6','Upper 6'].map(f=>[f,ri(60,180)]);
  const evt=[`${s.alum} reunion dinner`,'Parents and teachers meeting','Inter-house sports day','Alumni Business Xpo','Speech and prize giving','Careers mentorship evening'];
  const days=[9,16,23,30];const mons=['Jan','Feb','Mar','Apr'];
  const events=[0,1,2,3].map(i=>{const cap=ri(120,400);return{t:evt[(hashN(s.id)+i)%evt.length],day:ri(3,27),mon:mons[i],cap,rsvp:ri(Math.round(cap*.35),cap)}});
  return DASH[s.id]={sign,don,tours,biz,sectors:Object.entries(secs).sort((a,b)=>b[1]-a[1]),pass,sport,dias,forms,events,
    verified:ri(55,92),bizCount:ri(40,260),fees:ri(70,97),engage:ri(48,90),mentors:ri(12,90)};
}
const sum=a=>a.reduce((t,v)=>t+v,0);
const money=v=>v>=1e6?'$'+(v/1e6).toFixed(2)+'M':'$'+Math.round(v/1000)+'k';
const tint=(c,p)=>`color-mix(in srgb,${c} ${p}%,white)`;
const chg=a=>{const n=Math.max(1,Math.min(3,Math.floor(a.length/2)));const x=sum(a.slice(-n)),y=sum(a.slice(-2*n,-n))||1;return Math.round((x-y)/y*100)};
const Chg=({v})=>html`<span class="chg" style=${{background:v>=0?'#e3f6ea':'#fde8e8',color:v>=0?'#137a3a':'#b42318'}}>${v>=0?'▲':'▼'} ${Math.abs(v)}%</span>`;
const Spark=({v,c})=>{const mx=Math.max(...v),mn=Math.min(...v);const pts=v.map((x,i)=>`${i/(v.length-1||1)*100},${34-(x-mn)/(mx-mn||1)*30}`).join(' ');
  return html`<svg viewBox="0 0 100 36" preserveAspectRatio="none" class="w-full" style=${{height:'36px'}} aria-hidden="true"><polyline points=${pts} fill="none" stroke=${c} stroke-width="2.4" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/></svg>`};
const Ring=({pct,c,track,size=120})=>{const C=2*Math.PI*40;return html`<svg viewBox="0 0 100 100" style=${{width:size+'px',height:size+'px',transform:'rotate(-90deg)'}} aria-hidden="true"><circle cx="50" cy="50" r="40" fill="none" stroke=${track} stroke-width="10"/><circle cx="50" cy="50" r="40" fill="none" stroke=${c} stroke-width="10" stroke-linecap="round" stroke-dasharray=${`${pct/100*C} ${C}`}/></svg>`};
const Lg=({c,l})=>html`<span class="flex items-center gap-1.5"><i class="lg" style=${{background:c}}></i>${l}</span>`;
function Bars({labels,a,b,ca,cb,la,lb,fa=fmt,fb=fmt,h=200}){
  const ma=Math.max(...a)||1,mb=b?Math.max(...b)||1:1;
  return html`<div><div class="flex gap-4 text-[12px] mb-3 dmute"><${Lg} c=${ca} l=${la}/>${b&&html`<${Lg} c=${cb} l=${lb}/>`}</div>
    <div class="bars2" style=${{height:h+'px'}}>${labels.map((l,i)=>html`<div key=${l} class="bcol">
      <div class="bstk"><span class="bar striped" style=${{height:a[i]/ma*100+'%',background:ca}} title=${la+' '+l+': '+fa(a[i])}></span>${b&&html`<span class="bar" style=${{height:b[i]/mb*100+'%',background:cb}} title=${lb+' '+l+': '+fb(b[i])}></span>`}</div>
      <small>${l}</small></div>`)}</div></div>`;
}
function Donut({parts,center,sub}){
  const tot=sum(parts.map(p=>p[1]))||1;const C=2*Math.PI*42;let off=0;
  return html`<div class="flex flex-col items-center gap-5">
    <div class="relative flex-none" style=${{width:'150px',height:'150px'}}>
      <svg viewBox="0 0 100 100" style=${{width:'150px',height:'150px',transform:'rotate(-90deg)'}} aria-hidden="true">${parts.map(([l,v,c])=>{const len=v/tot*C;const el=html`<circle key=${l} cx="50" cy="50" r="42" fill="none" stroke=${c} stroke-width="12" stroke-dasharray=${`${Math.max(0,len-1.2)} ${C}`} stroke-dashoffset=${-off}/>`;off+=len;return el})}</svg>
      <div class="absolute inset-0 grid place-items-center text-center"><div><b class="block text-[19px] leading-none">${center}</b><small class="dmute">${sub}</small></div></div></div>
    <ul class="m-0 p-0 list-none grid gap-2 text-[13px] w-full">${parts.map(([l,v,c])=>html`<li key=${l} class="flex items-center gap-2"><i class="lg" style=${{background:c}}></i><span class="flex-1">${l}</span><b>${Math.round(v/tot*100)}%</b></li>`)}</ul></div>`;
}
function Lines({rows,series}){
  const W=320,H=150,lo=65,hi=100;const x=i=>i/(rows.length-1)*W;const y=v=>H-(v-lo)/(hi-lo)*H;
  return html`<div><div class="flex gap-4 text-[12px] mb-3 dmute">${series.map(([k,l,c])=>html`<${Lg} key=${k} c=${c} l=${`${l} · ${rows[rows.length-1][k]}% in ${rows[rows.length-1].y}`}/>`)}</div>
    <div class="relative" style=${{height:'176px'}}>
      <svg viewBox=${`0 0 ${W} ${H}`} preserveAspectRatio="none" class="absolute left-0 right-0 top-0 w-full" style=${{height:'150px'}} aria-hidden="true">
        ${[70,80,90,100].map(g=>html`<line key=${g} x1="0" x2=${W} y1=${y(g)} y2=${y(g)} stroke="#ececec" vector-effect="non-scaling-stroke"/>`)}
        ${series.map(([k,l,c])=>html`<polyline key=${k} points=${rows.map((r,i)=>x(i)+','+y(r[k])).join(' ')} fill="none" stroke=${c} stroke-width="3" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>`)}
      </svg>
      <div class="absolute left-0 right-0 bottom-0 flex justify-between text-[11px] dmute">${rows.map(r=>html`<span key=${r.y}>${r.y}</span>`)}</div></div></div>`;
}
function Kpi({label,value,v,c,delta,note}){
  return html`<div class="dk kpi"><div class="flex items-center justify-between gap-2"><p class="kh">${label}</p>${delta!=null&&html`<${Chg} v=${delta}/>`}</div>
    <p class="kv">${value}</p>${note&&html`<p class="m-0 text-[12px] dmute">${note}</p>`}${v&&html`<div class="mt-2"><${Spark} v=${v} c=${c}/></div>`}</div>`;
}
const DTABS=[['overview','Overview','overview'],['business','Alumni business','briefcase'],['school','School life','school'],['compare','Compare schools','chart']];
function Dashboard({go,initial}){
  const [sid,setSid]=useState(initial&&S.find(x=>x.id===initial)?initial:S[0].id);
  const [tab,setTab]=useState('overview');const [per,setPer]=useState(12);const [met,setMet]=useState('don');
  const s=S.find(x=>x.id===sid);const d=dash(s);
  const P=lum(s.p)>.75?'#6b6d73':s.p;const Q=lum(s.s)>.75||s.s.toLowerCase()===s.p.toLowerCase()?tint(s.p,45):s.s;
  useEffect(()=>{const r=document.documentElement.style;r.setProperty('--p',s.p);r.setProperty('--s',s.s);r.setProperty('--a',s.a);r.setProperty('--onp',on(s.p));r.setProperty('--ons',on(s.s));r.setProperty('--ona',on(s.a));
    try{history.replaceState(null,'','#dashboard--'+s.id)}catch(e){};document.title=`${s.short} insights · Schools of Zimbabwe`},[sid]);
  const ml=MON.slice(-per),sg=d.sign.slice(-per),dn=d.don.slice(-per),tr=d.tours.slice(-per);
  const rc=roll(s)+store.get('soz-roll-'+s.id,[]).length;
  const rankDon=[...S].sort((a,b)=>sum(dash(b).don)-sum(dash(a).don)).findIndex(x=>x.id===s.id)+1;
  const h=new Date().getHours();const greet=h<12?'Good morning':h<17?'Good afternoon':'Good evening';
  const MET={roll:['Roll Call members',x=>roll(x),fmt],don:['Donations, last 12 months',x=>sum(dash(x).don),money],biz:['Alumni businesses listed',x=>dash(x).bizCount,fmt],pass:['O-Level pass rate, 2026',x=>dash(x).pass[7].o,v=>v+'%'],tours:['Tour requests, last 12 months',x=>sum(dash(x).tours),fmt]};
  const head={overview:[`${greet}, alumni and parents`,`How ${s.name} is doing this year`],business:['Alumni business',`Businesses run by old pupils of ${s.name}`],school:['School life',`Results, sport, events and enrolment at ${s.name}`],compare:['Compare schools','All 20 schools side by side, each in its own colours']}[tab];
  const tot=sum(d.biz.map(b=>b.rev));
  const sectorParts=d.sectors.slice(0,5).map(([l,v],i)=>[l,v,[P,Q,tint(s.p,65),tint(s.p,40),tint(s.p,22)][i]]);
  return html`<div class="dash enter">
    <aside class="dside">
      <button class="flex items-center gap-3 text-left" onClick=${()=>go(null)} aria-label="Back to the website">
        <${Crest} size=${34} s=${s}/><span class="leading-tight"><b class="block">SOZ Insights</b><small class="dmute">Back to the website</small></span></button>
      <nav class="dnav" aria-label="Dashboard sections">${DTABS.map(([k,l,ic])=>html`<button key=${k} aria-current=${tab===k?'page':null} onClick=${()=>setTab(k)}><${Ic} n=${ic} size=${19}/>${l}</button>`)}</nav>
      <div class="bigcrest" style=${{'--cc':s.p}}>
        <img key=${s.id} src=${`img/c${pad(s.n)}.jpg`} alt=${s.name+' crest'}/>
        <p class="m-0 mt-2 font-black text-[17px] leading-tight text-center" style=${{color:P}}>${s.name}</p>
        <p class="m-0 text-[12px] dmute text-center">${s.city} · ${s.prov} · est. ${s.est}</p>
        <div class="swatch mt-3 w-full"><span style=${{flex:3,background:s.p}}></span><span style=${{flex:2,background:s.s}}></span><span style=${{flex:1,background:s.a,boxShadow:'inset 0 0 0 1px rgba(0,0,0,.1)'}}></span></div>
      </div>
      <div><p class="kh mb-2">Switch school</p>
        <div class="dcrests">${S.map(x=>html`<button key=${x.id} aria-pressed=${x.id===sid} onClick=${()=>setSid(x.id)} title=${x.name} aria-label=${x.name} style=${{'--cc':x.p}}><img src=${`img/c${pad(x.n)}.jpg`} alt=""/></button>`)}</div></div>
    </aside>
    <main class="dmain">
      <nav class="dtop" aria-label="Main app">
        <button class="dback" onClick=${()=>go(null)}><${Ic} n="back" size=${18}/>Back to the app</button>
        <div class="dlinks">
          <button onClick=${()=>go(null)}><${Ic} n="grid" size=${17}/>All schools</button>
          <button onClick=${()=>go(s.id)}><${Ic} n="overview" size=${17}/>${s.short} fact file</button>
          <button onClick=${()=>go('alumni--'+s.id)}><${Ic} n="alumni" size=${17}/>Alumni directory</button>
          <button aria-current="page"><${Ic} n="dash" size=${17}/>Insights</button>
          <button onClick=${()=>go('compare--'+s.id)}><${Ic} n="compare" size=${17}/>Compare</button>
        </div>
      </nav>
      <header class="flex items-end justify-between gap-4 flex-wrap">
        <div><p class="kh">${s.name} · Insights</p><h1 class="m-0 text-[34px] font-black tracking-tight leading-tight">${head[0]}</h1><p class="m-0 dmute">${head[1]}</p></div>
        ${(tab==='overview'||tab==='school')&&html`<div class="pchips" role="group" aria-label="Period">${[3,6,12].map(n=>html`<button key=${n} aria-pressed=${per===n} onClick=${()=>setPer(n)}>${n} months</button>`)}</div>`}
      </header>

      ${tab==='overview'&&html`<div class="dgrid" key=${'o'+sid}>
        <section class="dhero2 span3" style=${{background:s.p,color:on(s.p)}}>
          <div class="relative z-[1] flex gap-6 items-center justify-between h-full">
            <div><span class="text-[12px] font-bold rounded-full px-3 py-1" style=${{background:'rgba(255,255,255,.16)'}}>${s.short} · ${s.alum}</span>
              <h2 class="mt-3 mb-2 text-[30px] font-black leading-[1.05]">A ${dn[dn.length-1]>dn[0]?'strong':'steady'} year for the ${s.nick}</h2>
              <p class="m-0 opacity-85 max-w-[52ch]">${fmt(rc)} old pupils on the Roll Call, ${d.verified}% verified by the alumni office. ${fmt(sum(tr))} tour requests and ${money(sum(dn))} in donations over the last ${per} months. Ranked #${rankDon} of 20 schools for giving.</p>
              <div class="flex gap-2 mt-4 flex-wrap"><button class="btn" style=${{background:on(s.p),color:s.p}} onClick=${()=>go(s.id)}>Open fact file</button><button class="btn" style=${{background:'rgba(255,255,255,.16)',color:'inherit'}} onClick=${()=>setTab('business')}>Alumni business</button></div></div>
            <div class="relative flex-none grid place-items-center"><${Ring} pct=${d.verified} c=${on(s.p)} track=${on(s.p)==='#ffffff'?'rgba(255,255,255,.22)':'rgba(0,0,0,.12)'} size=${140}/>
              <div class="absolute text-center"><b class="block text-[28px] leading-none">${d.verified}%</b><small class="opacity-80">verified</small></div></div></div>
        </section>
        <section class="dk span1"><div class="flex items-center justify-between"><h3 class="dh">Upcoming</h3><span class="text-[12px] dmute">2027</span></div>
          <ul class="m-0 p-0 list-none grid gap-2 mt-3">${d.events.map(e=>html`<li key=${e.t} class="flex gap-3 items-center">
            <span class="dday" style=${{background:tint(s.p,12),color:P}}><b>${e.day}</b><small>${e.mon}</small></span>
            <span class="flex-1 min-w-0"><b class="block text-[13px] leading-tight">${e.t}</b><span class="block h-1.5 rounded-full mt-1.5" style=${{background:'#f0f0ef'}}><span class="block h-full rounded-full" style=${{width:e.rsvp/e.cap*100+'%',background:P}}></span></span><small class="dmute">${e.rsvp} of ${e.cap} RSVPs</small></span></li>`)}</ul></section>
        <${Kpi} label="Roll Call sign-ups" value=${fmt(sum(sg))} v=${sg} c=${P} delta=${chg(sg)} note=${`last ${per} months`}/>
        <${Kpi} label="Donations" value=${money(sum(dn))} v=${dn} c=${P} delta=${chg(dn)} note=${`last ${per} months`}/>
        <${Kpi} label="Tour requests" value=${fmt(sum(tr))} v=${tr} c=${P} delta=${chg(tr)} note=${`last ${per} months`}/>
        <${Kpi} label="Alumni businesses" value=${fmt(d.bizCount)} v=${d.biz.map(b=>b.rev).reverse()} c=${P} delta=${Math.round(sum(d.biz.map(b=>b.growth))/d.biz.length)} note="average growth"/>
        <section class="dk span3"><div class="flex items-center justify-between"><h3 class="dh">Roll Call sign-ups and donations</h3><span class="text-[12px] dmute">Monthly, 2026</span></div>
          <div class="mt-3"><${Bars} labels=${ml} a=${sg} b=${dn} ca=${P} cb=${Q} la="Sign-ups" lb="Donations" fb=${money}/></div></section>
        <section class="dk span1"><h3 class="dh">Where alumni live</h3>
          <ul class="m-0 p-0 list-none grid gap-3 mt-3">${d.dias.map(([c,v])=>html`<li key=${c} class="text-[13px]"><div class="flex justify-between"><span>${c}</span><b>${fmt(v)}</b></div>
            <span class="block h-2 rounded-full mt-1" style=${{background:'#f0f0ef'}}><span class="block h-full rounded-full" style=${{width:v/d.dias[0][1]*100+'%',background:c==='Zimbabwe'?P:Q}}></span></span></li>`)}</ul></section>
      </div>`}

      ${tab==='business'&&html`<div class="dgrid" key=${'b'+sid}>
        <${Kpi} label="Combined annual revenue" value=${money(tot)} v=${d.biz.map(b=>b.rev).reverse()} c=${P} note="top 10 listed businesses"/>
        <${Kpi} label="Jobs created" value=${fmt(sum(d.biz.map(b=>b.staff)))} note="people employed"/>
        <${Kpi} label="Average growth" value=${Math.round(sum(d.biz.map(b=>b.growth))/d.biz.length)+'%'} delta=${Math.round(sum(d.biz.map(b=>b.growth))/d.biz.length)} note="year on year"/>
        <${Kpi} label="Mentors offering time" value=${fmt(d.mentors)} note="to current pupils"/>
        <section class="dk span3"><div class="flex items-center justify-between"><h3 class="dh">Revenue by business</h3><span class="text-[12px] dmute">Annual, US$</span></div>
          <ul class="m-0 p-0 list-none grid gap-2.5 mt-3">${d.biz.map((b,i)=>html`<li key=${b.name} class="grid items-center gap-3" style=${{gridTemplateColumns:'200px minmax(0,1fr) 70px'}}>
            <span class="leading-tight min-w-0"><b class="block text-[13px] truncate">${b.name}</b><small class="dmute">${b.owner} · ${b.cls}</small></span>
            <span class="block h-3 rounded-full" style=${{background:'#f3f3f2'}}><span class="block h-full rounded-full ${''}" style=${{width:b.rev/d.biz[0].rev*100+'%',background:i<3?P:tint(s.p,i<6?60:35)}}></span></span>
            <b class="text-[13px] text-right">${money(b.rev)}</b></li>`)}</ul></section>
        <section class="dk span1"><h3 class="dh mb-3">Share by sector</h3><${Donut} parts=${sectorParts} center=${money(tot)} sub="revenue"/></section>
        <div class="span4 bcards">${d.biz.slice(0,8).map((b,i)=>html`<div key=${b.name} class="dk">
          <div class="flex items-center gap-3"><span class="bav" style=${{background:i%2?tint(s.p,14):s.p,color:i%2?P:on(s.p)}}>${b.name.split(' ').map(w=>w[0]).join('')}</span>
            <span class="leading-tight min-w-0"><b class="block truncate">${b.name}</b><small class="dmute">${b.sector}</small></span></div>
          <p class="m-0 mt-3 text-[12px] dmute">${b.owner}, Class of ${b.cls}</p>
          <div class="flex items-end justify-between mt-2"><span><b class="block text-[18px]">${money(b.rev)}</b><small class="dmute">${b.staff} staff</small></span><${Chg} v=${b.growth}/></div></div>`)}</div>
      </div>`}

      ${tab==='school'&&html`<div class="dgrid" key=${'s'+sid}>
        <${Kpi} label="O-Level pass rate" value=${d.pass[7].o+'%'} v=${d.pass.map(r=>r.o)} c=${P} delta=${d.pass[7].o-d.pass[6].o} note="2026, vs 2025"/>
        <${Kpi} label="A-Level pass rate" value=${d.pass[7].a+'%'} v=${d.pass.map(r=>r.a)} c=${Q} delta=${d.pass[7].a-d.pass[6].a} note="2026, vs 2025"/>
        <${Kpi} label="Fees collected" value=${d.fees+'%'} note="this term"/>
        <${Kpi} label="Parent engagement" value=${d.engage+'%'} note="attended a parents' meeting"/>
        <section class="dk span2"><h3 class="dh">Exam pass rates</h3><div class="mt-2"><${Lines} rows=${d.pass} series=${[['o','O-Level',P],['a','A-Level',Q]]}/></div></section>
        <section class="dk span2"><h3 class="dh">Pupils by form</h3><div class="mt-2"><${Bars} labels=${d.forms.map(f=>f[0].replace('Form ','F').replace('Lower 6','L6').replace('Upper 6','U6'))} a=${d.forms.map(f=>f[1])} ca=${P} la="Pupils enrolled" h=${170}/></div></section>
        <section class="dk span2"><div class="flex items-center justify-between"><h3 class="dh">Sports record</h3><span class="flex gap-3 text-[12px] dmute"><${Lg} c=${P} l="Won"/><${Lg} c=${tint(s.p,40)} l="Drawn"/><${Lg} c="#d9d9d7" l="Lost"/></span></div>
          <ul class="m-0 p-0 list-none grid gap-3 mt-3">${d.sport.map(x=>{const t=x.w+x.d+x.l;return html`<li key=${x.n} class="text-[13px]"><div class="flex justify-between mb-1"><b>${x.n}</b><span class="dmute">${x.w}W ${x.d}D ${x.l}L · ${Math.round(x.w/t*100)}% wins</span></div>
            <span class="flex h-3 rounded-full overflow-hidden"><span style=${{width:x.w/t*100+'%',background:P}}></span><span style=${{width:x.d/t*100+'%',background:tint(s.p,40)}}></span><span style=${{width:x.l/t*100+'%',background:'#d9d9d7'}}></span></span></li>`})}</ul></section>
        <section class="dk span2"><div class="flex items-center justify-between"><h3 class="dh">Tour requests</h3><span class="text-[12px] dmute">Last ${per} months</span></div><div class="mt-2"><${Bars} labels=${ml} a=${tr} ca=${Q} la="Tours requested" h=${170}/></div></section>
      </div>`}

      ${tab==='compare'&&(()=>{const [ml2,fn,ff]=MET[met];const rows=[...S].map(x=>[x,fn(x)]).sort((a,b)=>b[1]-a[1]);const mx=rows[0][1];
        return html`<div class="grid gap-4" key="c">
          <div class="pchips self-start" role="group" aria-label="Measure">${Object.entries(MET).map(([k,v])=>html`<button key=${k} aria-pressed=${met===k} onClick=${()=>setMet(k)}>${v[0].split(',')[0]}</button>`)}</div>
          <section class="dk"><div class="flex items-center justify-between"><h3 class="dh">${ml2}</h3><span class="text-[12px] dmute">${s.short} ranks #${rows.findIndex(r=>r[0].id===s.id)+1} of 20</span></div>
            <ul class="m-0 p-0 list-none grid gap-2 mt-4">${rows.map(([x,v],i)=>html`<li key=${x.id}><button class="cmprow" aria-current=${x.id===sid?'true':null} onClick=${()=>setSid(x.id)} style=${{'--cc':x.p}}>
              <span class="w-6 text-right text-[12px] dmute">${i+1}</span><img src=${`img/c${pad(x.n)}.jpg`} alt="" class="dcr"/>
              <span class="w-[220px] text-left text-[13px] font-semibold truncate">${x.name}</span>
              <span class="flex-1 h-4 rounded-full" style=${{background:'#f3f3f2'}}><span class="block h-full rounded-full" style=${{width:Math.max(3,v/mx*100)+'%',background:x.p,boxShadow:lum(x.p)>.75?'inset 0 0 0 1px #bbb':'none'}}></span></span>
              <b class="w-[72px] text-right text-[13px]">${ff(v)}</b></button></li>`)}</ul></section></div>`})()}
      <p class="m-0 text-[12px] dmute">Demo dashboard. All figures are randomly generated for each school and do not describe the real schools.</p>
    </main>
  </div>`;
}


/* ---------- 3-school comparison matrix (illustrative data) ---------- */
const GEO={Harare:[-17.83,31.05],Bulawayo:[-20.15,28.58],Chishawasha:[-17.75,31.2],Esigodini:[-20.28,28.93],Goromonzi:[-17.87,31.37],Gweru:[-19.45,29.82],Marondera:[-18.19,31.55],Masvingo:[-20.07,30.83],Mutare:[-18.97,32.67],Zvimba:[-17.6,30.5]};
const km=(a,b)=>{const R=6371,r=Math.PI/180,[la1,lo1]=a,[la2,lo2]=b;const x=Math.sin((la2-la1)*r/2)**2+Math.cos(la1*r)*Math.cos(la2*r)*Math.sin((lo2-lo1)*r/2)**2;return 2*R*Math.asin(Math.sqrt(x))};
const hm=m=>m<60?m+' min':Math.floor(m/60)+'h'+(m%60?' '+String(m%60).padStart(2,'0'):'');
const LEVELS=['Basic','Developing','Strong','Exceptional'];
const STYLES=['Restorative','Traditional','Firm and fair','Honour code','Pastoral'];
const MCATS=[
 ['Hardware and specs','The physical build',[
  ['campus','Campus build and maintenance','m_building','Like a phone\u2019s build quality: grounds, buildings, labs and how well they are kept.'],
  ['ratio','Class size and teacher ratio','m_users','Like RAM: fewer pupils per teacher means more bandwidth for each child.'],
  ['safety','Safety and security','m_shield','Like a phone\u2019s security chip: gate control, supervision, health care and safeguarding.'],
  ['commute','Distance and commute','m_pin','Like signal strength: how easy it is to get there every day.'],
  ['tech','Tech and connectivity','m_wifi','Like the chipset: Wi-Fi, devices, coding and computer labs.']]],
 ['Software and performance','The learning experience',[
  ['curric','Curriculum and exam board','m_book','Like the operating system: which exams the school runs and how well they fit your plans.'],
  ['acad','Academic track record','m_trophy','Like benchmark scores: O-Level pass rate and its direction.'],
  ['teach','Teaching quality and staff stability','school','Like software updates: skilled teachers who stay for years.'],
  ['support','Learning support and inclusion','m_heart','Like accessibility settings: help for children who learn differently.'],
  ['pressure','Homework and exam pressure','m_battery','Like battery drain: balanced is best, too intense wears children out.']]],
 ['Ecosystem and features','Life beyond the classroom',[
  ['extra','Extracurriculars and sports','m_award','Like the app store: clubs, teams and activities on offer.'],
  ['disc','Discipline and culture','m_scale','Like system stability: clear rules, fairly applied.'],
  ['comms','Communication and transparency','m_msg','Like notifications: how well the school keeps parents informed.'],
  ['values','Values and character building','m_compass','Like the design philosophy: what kind of young adult the school shapes.'],
  ['food','Food and nutrition','m_food','Like charging: what fuels pupils through the day.']]],
 ['Value and longevity','Total cost of ownership',[
  ['cost','Total annual cost (all-in)','m_wallet','Like the price plus accessories: tuition and the hidden extras (uniform, trips, levies).'],
  ['pay','Payment flexibility and scholarships','m_percent','Like trade-in and instalments: payment plans, bursaries and sibling discounts.'],
  ['alum','Alumni network and outcomes','m_network','Like the ecosystem: how far old pupils reach and help each other.'],
  ['trans','Transition and progression','m_arrow','Like years of updates: how smoothly a child moves from Form 1 to Upper 6 and beyond.'],
  ['reviews','Parent reviews and word of mouth','m_msgheart','Like user reviews: what other parents say.']]]];
const METRICS=MCATS.flatMap(c=>c[2]);
const CATC=['#0f5e5a','#2f3e8f','#7a2f6b','#9a5b00'];
const CMP={};
function cmpData(s,from){
  const key=s.id+'|'+from;if(CMP[key])return CMP[key];
  const r=rng(hashN(s.id+'cmp'));const ri=(a,b)=>Math.round(a+r()*(b-a));const half=(a,b)=>Math.round((a+r()*(b-a))*2)/2;
  const ind=/Independent|Anglican/.test(s.kind),cath=/Catholic|Jesuit|Marist/.test(s.kind),gov=/Government/.test(s.kind);
  const d={};const st=(v,k)=>({v,score:v/5*100});
  d.campus=st(half(ind?3.5:2.5,5));
  const ratio=ind?ri(12,18):cath?ri(16,24):ri(20,32);d.ratio={v:ratio,score:Math.max(0,Math.min(100,(34-ratio)/22*100))};
  d.safety={v:ri(ind?84:72,98)};d.safety.score=d.safety.v;
  const here=GEO[s.city]||GEO.Harare,base=GEO[from];const dist=km(here,base);
  const mins=dist<8?ri(12,30):Math.round(dist*1.25/80*60+15);
  const dots=mins<=25?5:mins<=45?4:mins<=90?3:mins<=210?2:1;d.commute={v:dots,mins,score:dots/5*100};
  d.tech={v:ri(ind?68:40,ind?98:88)};d.tech.score=d.tech.v;
  const tags=ind?(r()<.35?['Cambridge','IB']:['Cambridge']):cath?(r()<.5?['ZIMSEC','Cambridge']:['ZIMSEC']):['ZIMSEC'];
  d.curric={tags,v:ri(62,97)};d.curric.score=d.curric.v;
  const ps=dash(s).pass;d.acad={v:ps[7].o,trend:ps[7].o-ps[6].o,score:ps[7].o};
  d.teach=st(half(3,5));
  const lv=ri(ind?2:1,4);d.support={v:lv,score:lv/4*100};
  const pr=ri(20,88);d.pressure={v:pr,label:pr<35?'Low':pr<=65?'Balanced':'Intense',score:Math.round(100-Math.abs(pr-50)*1.6)};
  d.extra={v:ri(55,97),clubs:ri(10,42)};d.extra.score=d.extra.v;
  d.disc={...st(half(3,5)),style:STYLES[Math.floor(r()*STYLES.length)]};
  d.comms={v:ri(52,96)};d.comms.score=d.comms.v;
  const vd=ri(3,5);d.values={v:vd,score:vd/5*100};
  d.food=st(half(2.5,5));
  const tu=ind?ri(60,120)*100:cath?ri(25,60)*100:gov?ri(5,20)*100:ri(8,20)*100;const ex=ri(3,25)*100;
  d.cost={tuition:tu,extras:ex,v:tu+ex,score:Math.max(0,Math.min(100,100-(tu+ex-500)/13000*100))};
  const pills=['Payment plans','Bursaries','Sibling discount'].filter(()=>r()<.62);d.pay={pills,v:Math.min(99,ri(38,62)+pills.length*12)};d.pay.score=d.pay.v;
  d.alum={v:ri(52,96)};d.alum.score=d.alum.v;
  const tr=ri(2,5);d.trans={v:tr,score:tr/5*100};
  d.reviews={v:Math.round((3.4+r()*1.5)*10)/10,count:ri(24,320)};d.reviews.score=d.reviews.v/5*100;
  return CMP[key]=d;
}
/* --- visual pieces --- */
const Stars=({v,c})=>html`<span class="stars" aria-label=${v+' out of 5'}><span class="sbg">★★★★★</span><span class="sfg" style=${{width:v/5*100+'%',color:c}}>★★★★★</span></span>`;
const Dots=({v,c,n=5})=>html`<span class="flex gap-1.5" aria-label=${v+' of '+n}>${Array.from({length:n},(_,i)=>html`<i key=${i} class="cdot" style=${{background:i<v?c:'#e4e4e2'}}></i>`)}</span>`;
const PBar=({v,c,h=8})=>html`<span class="block w-full rounded-full overflow-hidden" style=${{height:h+'px',background:'#efefed'}}><span class="block h-full rounded-full cgrow" style=${{width:Math.max(2,v)+'%',background:c}}></span></span>`;
const Gauge=({v,c})=>{const L=Math.PI*34;return html`<svg viewBox="0 0 80 46" width="80" height="46" aria-hidden="true"><path d="M6 40a34 34 0 0 1 68 0" fill="none" stroke="#efefed" stroke-width="8" stroke-linecap="round"/><path d="M6 40a34 34 0 0 1 68 0" fill="none" stroke=${c} stroke-width="8" stroke-linecap="round" stroke-dasharray=${`${v/100*L} ${L}`}/><text x="40" y="40" text-anchor="middle" font-size="15" font-weight="800" fill="#151517">${v}%</text></svg>`};
const Pill=({t,c,soft})=>html`<span class="cpill" style=${soft?{background:tint(c,12),color:c}:{background:c,color:on(c)}}>${t}</span>`;
function Cell({m,d,c,mx}){
  switch(m){
    case 'campus':case 'teach':case 'food':return html`<div class="flex items-center gap-2"><${Stars} v=${d.v} c=${c}/><b>${d.v.toFixed(1)}</b></div>`;
    case 'ratio':return html`<div class="grid gap-2"><span class="cbadge" style=${{borderColor:c,color:c}}>1:${d.v}</span><${PBar} v=${d.score} c=${c}/></div>`;
    case 'safety':return html`<${Gauge} v=${d.v} c=${c}/>`;
    case 'commute':return html`<div class="grid gap-1.5"><${Dots} v=${d.v} c=${c}/><small class="dmute">${hm(d.mins)} by road</small></div>`;
    case 'tech':case 'comms':return html`<div class="grid gap-1.5"><b>${d.v}<small class="dmute font-normal">/100</small></b><${PBar} v=${d.v} c=${c}/></div>`;
    case 'curric':return html`<div class="grid gap-2"><span class="flex gap-1 flex-wrap">${d.tags.map(t=>html`<${Pill} key=${t} t=${t} c=${c}/>`)}</span><small class="dmute">${d.v}% fit</small></div>`;
    case 'acad':return html`<div class="grid gap-1.5"><span class="flex items-center gap-2"><b>${d.v}%</b><span class="text-[12px] font-bold" style=${{color:d.trend>=0?'#137a3a':'#b42318'}}>${d.trend>=0?'▲':'▼'} ${Math.abs(d.trend)}</span></span><${PBar} v=${d.v} c=${c}/></div>`;
    case 'support':return html`<div class="grid gap-1.5"><span class="flex gap-1">${LEVELS.map((l,i)=>html`<i key=${l} class="cseg" style=${{background:i<d.v?c:'#e4e4e2'}}></i>`)}</span><small class="dmute">${LEVELS[d.v-1]}</small></div>`;
    case 'pressure':return html`<div class="grid gap-1.5"><span class="cbal"><i style=${{left:d.v+'%',background:c}}></i></span><span class="flex justify-between text-[10px] dmute"><span>Low</span><span>Balanced</span><span>Intense</span></span><small><b>${d.label}</b></small></div>`;
    case 'extra':return html`<div class="flex items-center gap-3"><span class="relative grid place-items-center"><${Ring} pct=${d.v} c=${c} track="#efefed" size=${46}/><b class="absolute text-[11px]">${d.v}%</b></span><span class="cbadge" style=${{borderColor:c,color:c}}>${d.clubs} clubs</span></div>`;
    case 'disc':return html`<div class="grid gap-1.5"><span class="flex items-center gap-2"><${Stars} v=${d.v} c=${c}/><b>${d.v.toFixed(1)}</b></span><span><${Pill} t=${d.style} c=${c} soft/></span></div>`;
    case 'values':return html`<${Dots} v=${d.v} c=${c}/>`;
    case 'trans':return html`<div class="grid gap-1.5"><${Dots} v=${d.v} c=${c}/><small class="dmute">${['','Some gaps','Some gaps','Smooth','Very smooth','Seamless'][d.v]}</small></div>`;
    case 'cost':return html`<div class="grid gap-1.5"><b>$${fmt(d.v)}<small class="dmute font-normal"> a year</small></b>
      <span class="flex w-full rounded-full overflow-hidden" style=${{height:'10px',background:'#efefed'}}><span class="cgrow" style=${{width:d.tuition/mx*100+'%',background:c}}></span><span class="cgrow" style=${{width:d.extras/mx*100+'%',background:tint(c,45)}}></span></span>
      <small class="dmute">Tuition $${fmt(d.tuition)} + extras $${fmt(d.extras)}</small></div>`;
    case 'pay':return html`<div class="grid gap-1.5"><span class="flex gap-1 flex-wrap">${d.pills.length?d.pills.map(t=>html`<${Pill} key=${t} t=${t} c=${c} soft/>`):html`<small class="dmute">No options listed</small>`}</span><${PBar} v=${d.v} c=${c}/></div>`;
    case 'alum':return html`<div class="grid gap-1.5"><b>${d.v}% <small class="dmute font-normal">reach</small></b><${PBar} v=${d.v} c=${c}/></div>`;
    case 'reviews':return html`<div class="grid gap-1"><span class="flex items-center gap-2"><${Stars} v=${d.v} c=${c}/><b>${d.v.toFixed(1)}</b></span><small class="dmute">${d.count} reviews</small></div>`;
  }
}
const colC=s=>lum(s.p)>.75?'#6b6d73':s.p;
function Picker({taken,onPick,onClose}){
  const [q,setQ]=useState('');const ref=useRef(null);
  useEffect(()=>{ref.current&&ref.current.focus();const k=e=>e.key==='Escape'&&onClose();addEventListener('keydown',k);return()=>removeEventListener('keydown',k)},[]);
  const list=S.filter(x=>!taken.includes(x.id)&&(x.name+' '+x.city+' '+x.short).toLowerCase().includes(q.toLowerCase()));
  return html`<div class="cpick" role="dialog" aria-label="Choose a school">
    <label class="search" style=${{minHeight:'42px'}}><span class="sico"><${Ic} n="search" size=${16} sw=${2.2}/></span><input ref=${ref} value=${q} onInput=${e=>setQ(e.target.value)} placeholder="Search schools…" aria-label="Search schools"/></label>
    <ul class="m-0 p-0 list-none mt-2 grid gap-1 overflow-auto" style=${{maxHeight:'300px'}}>${list.map(x=>html`<li key=${x.id}><button class="cpickrow" onClick=${()=>onPick(x.id)}><img src=${`img/c${pad(x.n)}.jpg`} alt="" class="dcr"/><span class="text-left leading-tight"><b class="block text-[13px]">${x.name}</b><small class="dmute">${x.city}</small></span></button></li>`)}
      ${!list.length&&html`<li class="text-[13px] dmute p-2">No school matches.</li>`}</ul></div>`;
}
const DEF_CMP=['prince-edward-school','chisipite-senior-school','falcon-college'];
function Compare({go,initial}){
  const init=()=>{const ids=(initial&&initial!=='all'?initial.split(','):[]).filter(id=>S.some(x=>x.id===id));
    if(ids.length===1){for(const d of DEF_CMP)if(ids.length<3&&!ids.includes(d))ids.push(d)}return [0,1,2].map(i=>(ids.length?ids:DEF_CMP)[i]||null)};
  const [slots,setSlots]=useState(init);const [pick,setPick]=useState(-1);const [diff,setDiff]=useState(false);const [stars,setStars]=useState([]);const [from,setFrom]=useState('Harare');
  const sch=slots.map(id=>id&&S.find(x=>x.id===id));const act=sch.filter(Boolean);
  useEffect(()=>{try{history.replaceState(null,'','#compare--'+slots.filter(Boolean).join(','))}catch(e){};document.title='Compare schools · Schools of Zimbabwe'},[slots]);
  const data=sch.map(s=>s&&cmpData(s,from));
  const w=k=>stars.includes(k)?3:1;
  const total=d=>d?Math.round(METRICS.reduce((t,[k])=>t+d[k].score*w(k),0)/METRICS.reduce((t,[k])=>t+w(k),0)):0;
  const totals=data.map(total);const best=act.length>1?totals.indexOf(Math.max(...totals.map((t,i)=>sch[i]?t:-1))):-1;
  const mxCost=Math.max(1,...data.filter(Boolean).map(d=>d.cost.v));
  const rowInfo=k=>{const sc=data.map(d=>d?d[k].score:null);const vals=sc.filter(v=>v!=null);const mx=Math.max(...vals),mn=Math.min(...vals);return{sc,win:vals.length>1&&mx-mn>=1?mx:null,same:vals.length<2||mx-mn<5}};
  const toggleStar=k=>setStars(st=>st.includes(k)?st.filter(x=>x!==k):st.length<3?[...st,k]:st);
  const setSlot=(i,id)=>{setSlots(sl=>sl.map((x,j)=>j===i?id:x));setPick(-1)};
  const verdict=sch.map((s,i)=>{if(!s)return null;const rel=METRICS.map(([k,l])=>{const others=data.filter((d,j)=>d&&j!==i).map(d=>d[k].score);const ref=others.length?others.reduce((a,b)=>a+b,0)/others.length:50;return[l,data[i][k].score-ref]}).sort((a,b)=>b[1]-a[1]);return{str:rel[0][0],off:rel[rel.length-1][0]}});
  const summary=()=>'School comparison on Schools of Zimbabwe:\n'+sch.map((s,i)=>s&&`${s.name}: ${totals[i]}/100${i===best?' (best match)':''}. Strength: ${verdict[i].str}. Trade-off: ${verdict[i].off}.`).filter(Boolean).join('\n')+'\n'+location.href;
  const share=async()=>{const t=summary();try{if(navigator.share){await navigator.share({title:'School comparison',text:t});return}}catch(e){return}open('https://wa.me/?text='+encodeURIComponent(t),'_blank','noopener')};
  const cols={gridTemplateColumns:'290px repeat(3,minmax(0,1fr))'};
  return html`<div class="cmp enter">
    <nav class="dtop" aria-label="Main app" style=${{margin:0}}>
      <button class="dback" style=${{background:'#151517',color:'#fff'}} onClick=${()=>go(null)}><${Ic} n="back" size=${18}/>Back to the app</button>
      <div class="dlinks">
        <button onClick=${()=>go(null)}><${Ic} n="grid" size=${17}/>All schools</button>
        <button onClick=${()=>go('alumni')}><${Ic} n="alumni" size=${17}/>Alumni directory</button>
        <button onClick=${()=>go('dashboard'+(act[0]?'--'+act[0].id:''))}><${Ic} n="dash" size=${17}/>Insights</button>
        <button aria-current="page" style=${{background:'#efefed',color:'#151517'}}><${Ic} n="compare" size=${17}/>Compare</button>
      </div>
    </nav>
    <div class="cwrap">
      <header class="flex items-end justify-between gap-4 flex-wrap">
        <div><p class="kh">Schools of Zimbabwe · Compare</p><h1 class="m-0 text-[34px] font-black tracking-tight leading-tight">Compare up to 3 schools</h1>
          <p class="m-0 dmute">20 measures in 4 groups. Star up to 3 that matter most to you and the scores reweight.</p></div>
        <div class="flex items-center gap-3 flex-wrap">
          <label class="flex items-center gap-2 text-[13px] font-semibold">Commute from
            <select class="csel" value=${from} onChange=${e=>setFrom(e.target.value)}><option>Harare</option><option>Bulawayo</option><option>Gweru</option><option>Mutare</option><option>Masvingo</option></select></label>
          <button class="ctog" role="switch" aria-checked=${diff} onClick=${()=>setDiff(!diff)}><i></i>Differences only</button>
          <span class="cprio"><${Ic} n="star" size=${16}/>${stars.length} of 3 priorities${stars.length?html` <button class="underline ml-1" onClick=${()=>setStars([])}>clear</button>`:''}</span>
        </div>
      </header>

      <div class="chead" style=${cols}>
        <div class="flex flex-col justify-end gap-1 pb-2"><p class="kh">Overall score</p><p class="m-0 text-[12px] dmute">Weighted average out of 100${stars.length?', priorities count 3×':''}.</p></div>
        ${sch.map((s,i)=>s?html`<div key=${'s'+i} class="cslot" style=${{'--cc':colC(s)}}>
            ${i===best&&html`<span class="cbest" style=${{background:colC(s),color:on(colC(s))}}><${Ic} n="star" size=${12} sw=${2.4}/>Best match</span>`}
            <button class="cx" onClick=${()=>setSlot(i,null)} aria-label=${'Remove '+s.name}><${Ic} n="x" size=${14} sw=${2.4}/></button>
            <div class="flex items-center gap-3">
              <img src=${`img/c${pad(s.n)}.jpg`} alt="" class="ccrest"/>
              <span class="relative grid place-items-center flex-none"><${Ring} pct=${totals[i]} c=${colC(s)} track="#efefed" size=${62}/><b class="absolute text-[17px]">${totals[i]}</b></span>
            </div>
            <b class="block mt-2 leading-tight" style=${{color:colC(s)}}>${s.name}</b><small class="dmute">${s.city} · ${s.prov}</small>
            <div class="relative mt-2"><button class="cswap" onClick=${()=>setPick(pick===i?-1:i)} aria-expanded=${pick===i}>Swap school</button>
              ${pick===i&&html`<${Picker} taken=${slots.filter(Boolean)} onPick=${id=>setSlot(i,id)} onClose=${()=>setPick(-1)}/>`}</div>
          </div>`:html`<div key=${'e'+i} class="cslot cempty relative">
            <button class="cadd" onClick=${()=>setPick(pick===i?-1:i)} aria-expanded=${pick===i}><span>+</span>Add a school</button>
            ${pick===i&&html`<${Picker} taken=${slots.filter(Boolean)} onPick=${id=>setSlot(i,id)} onClose=${()=>setPick(-1)}/>`}</div>`)}
      </div>

      ${MCATS.map(([cat,sub,ms],ci)=>{const rows=ms.filter(([k])=>!diff||!rowInfo(k).same);const cc=CATC[ci];return html`<section key=${cat} class="ccat" style=${{'--k':cc}}>
        <div class="ccath" style=${cols}><div><span class="cnum">${ci+1}</span><b class="text-[17px]">${cat}</b> <small>· ${sub}</small><span class="ml-auto text-[12px] font-bold opacity-80">${rows.length} of ${ms.length} measures</span></div></div>
        ${rows.map(([k,label,icon,tip])=>{const ri=rowInfo(k);const starred=stars.includes(k);return html`<div key=${k} class=${'crow'+(starred?' cstar':'')} style=${cols}>
          <div class="cmet">
            <button class="cst" aria-pressed=${starred} disabled=${!starred&&stars.length>=3} onClick=${()=>toggleStar(k)} aria-label=${(starred?'Remove ':'Mark ')+label+' as a priority'} title=${starred?'Priority':'Mark as priority'}>${starred?'★':'☆'}</button>
            <span class="cic"><${Ic} n=${icon} size=${18}/></span>
            <span class="ctipw" tabindex="0"><span class="text-[13px] font-semibold leading-tight">${label}</span><span class="ctip" role="tooltip">${tip}</span></span>
          </div>
          ${sch.map((s,i)=>s?html`<div key=${i} class="ccell" style=${ri.win!=null&&ri.sc[i]===ri.win?{background:tint(colC(s),14),boxShadow:`inset 0 0 0 2px ${colC(s)}`}:{background:tint(colC(s),4)}}>
              ${ri.win!=null&&ri.sc[i]===ri.win&&html`<span class="cwin" style=${{background:colC(s),color:on(colC(s))}} aria-label="Best in this row"><${Ic} n="check" size=${11} sw=${3}/></span>`}
              <${Cell} m=${k} d=${data[i][k]} c=${colC(s)} mx=${mxCost}/></div>`:html`<div key=${i} class="ccell"></div>`)}
        </div>`})}
        ${!rows.length&&html`<p class="m-0 p-4 text-[13px] dmute">No big differences in this group.</p>`}
      </section>`})}

      <section class="cverd" style=${cols}>
        <div><p class="kh">Verdict</p><p class="m-0 mt-1 text-[13px] dmute">Each school's biggest strength and trade-off against the others.</p>
          <div class="flex gap-2 mt-3 flex-wrap cnoprint"><button class="btn" style=${{background:'#151517',color:'#fff'}} onClick=${()=>print()}>Print</button><button class="btn btn-o" onClick=${share}>Share comparison</button></div></div>
        ${sch.map((s,i)=>s?html`<div key=${i} class="cv" style=${{borderTopColor:colC(s)}}>
          <b style=${{color:colC(s)}}>${s.short} · ${totals[i]}/100</b>
          <p class="m-0 mt-2 text-[13px]"><span class="cvk" style=${{background:'#e3f6ea',color:'#137a3a'}}>Strength</span> ${verdict[i].str}</p>
          <p class="m-0 mt-2 text-[13px]"><span class="cvk" style=${{background:'#fde8e8',color:'#b42318'}}>Trade-off</span> ${verdict[i].off}</p></div>`:html`<div key=${i}></div>`)}
      </section>
      <p class="m-0 text-[12px] dmute">Demo comparison. Scores, fees, ratings and reviews are randomly generated for each school and do not describe the real schools. Road times are rough estimates.</p>
    </div>
  </div>`;
}

/* ---------- app ---------- */
function App(){
  const read=()=>{const h=decodeURIComponent(location.hash.slice(1));return S.find(s=>s.id===h)||null};
  const readDir=()=>{const h=decodeURIComponent(location.hash.slice(1));return h==='alumni'?'all':h.startsWith('alumni--')?h.slice(8):null};
  const readDash=()=>{const h=decodeURIComponent(location.hash.slice(1));return h==='dashboard'?'all':h.startsWith('dashboard--')?h.slice(11):null};
  const [dashF,setDashF]=useState(readDash);
  const readCmp=()=>{const h=decodeURIComponent(location.hash.slice(1));return h==='compare'?'all':h.startsWith('compare--')?h.slice(9):null};
  const [cmpF,setCmpF]=useState(readCmp);
  const [dirF,setDirF]=useState(readDir);
  const [cur,setCur]=useState(read);const [splash,setSplash]=useState(()=>!read()&&!readDir()&&!readDash()&&!readCmp());const [entered,setEntered]=useState(false);const [pOpen,setPOpen]=useState(false);const [tab,setTab]=useState('overview');const wideNow=useMedia('(min-width:1024px)');const [sheet,setSheet]=useState(null);
  useEffect(()=>{const h=e=>setSheet(e.detail);addEventListener('soz-sheet',h);return()=>removeEventListener('soz-sheet',h)},[]);
  const {map,addFiles,reset}=usePortraits();
  useEffect(()=>{const h=()=>{setCur(read());setDirF(readDir());setDashF(readDash());setCmpF(readCmp());window.scrollTo({top:0})};window.addEventListener('hashchange',h);return()=>window.removeEventListener('hashchange',h)},[]);
  const go=id=>{setSplash(false);if(id)location.hash=id;else{history.replaceState(null,'',location.pathname+location.search);setCur(null);setDirF(null);setDashF(null);setCmpF(null);window.scrollTo({top:0})}};
  useEffect(()=>{if(dashF)return;const r=document.documentElement.style;const s=cur||{p:'#1f2a44',s:'#b4232a',a:'#d4a72c'};
    r.setProperty('--p',s.p);r.setProperty('--s',s.s);r.setProperty('--a',s.a);r.setProperty('--onp',on(s.p));r.setProperty('--ons',on(s.s));r.setProperty('--ona',on(s.a));
    r.setProperty('--pt',lum(s.p)>.3?(lum(s.s)<.1?s.s:'#151517'):s.p);
    document.title=cur?`${cur.name} · Schools of Zimbabwe`:'Schools of Zimbabwe'},[cur,dashF]);
  const closeP=useCallback(()=>setPOpen(false),[]);
  const openP=useCallback(()=>setPOpen(true),[]);
  if(!IN_DESK&&!wideNow)return html`<${React.Fragment}><${DesktopView}/>${sheet&&html`<${Sheet} d=${sheet} onClose=${()=>setSheet(null)}/>`}<//>`;
  return html`<${React.Fragment}>
    ${cmpF?html`<${Compare} key=${'c'} initial=${cmpF} go=${go}/>`:dashF?html`<${Dashboard} key=${dashF} initial=${dashF} go=${go}/>`:!cur&&!dirF&&splash?html`<${React.Fragment}><${Splash} go=${go} browse=${()=>setSplash(false)} portraits=${map}/>${!entered&&html`<${Preloader} onEnter=${()=>setEntered(true)}/>`}<//>`:dirF?html`<${Directory} key=${dirF} initial=${dirF} go=${go} openPortraits=${openP}/>`:cur?html`<${School} key=${cur.id} s=${cur} go=${go} portraits=${map} openPortraits=${openP} tab=${tab} setTab=${setTab}/>`:html`<${Intro} go=${go} portraits=${map} openPortraits=${openP}/>`}
    ${sheet&&html`<${Sheet} d=${sheet} onClose=${()=>setSheet(null)}/>`}
    ${pOpen&&html`<${Modal} title="Uniform portraits" kicker="Schools of Zimbabwe" onClose=${closeP}><${PortraitBody} count=${Object.keys(map).length} addFiles=${addFiles} reset=${reset}/><//>`}
  <//>`;
}
createRoot(document.getElementById('root')).render(html`<${App}/>`);
