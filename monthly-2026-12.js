/* 2026-12 增量100詞；501–600及故事51–60的ID永久不變。 */
const RAW = `
whisk|v.|用打蛋器攪拌|wɪsk|Whisk the eggs until smooth.|把雞蛋攪拌到滑順。|She used a whisk for the sauce.|她用打蛋器調製醬汁。|L3
saucepan|n.|平底深鍋|ˈsɔspæn|Heat the soup in a saucepan.|在平底深鍋裡加熱湯。|The saucepan has a long handle.|這個平底深鍋有長把手。|L4
chopsticks|n.|筷子|ˈtʃɑpˌstɪks|These chopsticks are easy to hold.|這雙筷子很好拿。|Please place the chopsticks on the rest.|請把筷子放在筷架上。|L2
savory|adj.|鹹香可口的|ˈsevərɪ|The savory pie smelled wonderful.|這個鹹派聞起來很香。|I prefer savory snacks to sweet ones.|比起甜食，我更喜歡鹹香點心。|L4
aroma|n.|香氣|əˈromə|The aroma of soup filled the kitchen.|湯的香氣充滿廚房。|Coffee has a warm aroma.|咖啡有溫暖的香氣。|L4
garnish|v.|裝飾食物|ˈɡɑrnɪʃ|Garnish the noodles with green onions.|用蔥花裝飾麵條。|She will garnish the cake with fruit.|她會用水果裝飾蛋糕。|L5
simmer|v.|慢火燉煮|ˈsɪmɚ|Let the sauce simmer for ten minutes.|讓醬汁小火煮十分鐘。|The soup can simmer while we set the table.|我們擺桌時，湯可以慢火燉煮。|L4
leftover|n.|剩菜；剩餘食物|ˈlɛftˌovɚ|We saved the leftover rice for lunch.|我們把剩飯留作午餐。|This leftover soup still tastes good.|這份剩湯還是很好喝。|L3
homemade|adj.|自製的|ˌhomˈmed|Her homemade jam is popular.|她自製的果醬很受歡迎。|We brought homemade cookies to the picnic.|我們帶自製餅乾去野餐。|L3
whip up|phr.|迅速做出|wɪp ʌp|Dad can whip up a quick dinner.|爸爸能迅速做出一頓晚餐。|I will whip up a sandwich after class.|下課後我會快速做個三明治。|口語
barcode|n.|條碼|ˈbɑrˌkod|The barcode will not scan clearly.|這個條碼掃不清楚。|The clerk checked the barcode twice.|店員核對了兩次條碼。|L3
invoice|n.|發票；帳單明細|ˈɪnˌvɔɪs|Please keep the invoice in a safe place.|請把發票明細放在安全的地方。|The invoice lists every item we bought.|發票明細列出我們買的每樣商品。|L4
store credit|n.|商店抵用額|stɔr ˈkrɛdɪt|The shop offered store credit for the return.|商店為退貨提供抵用額。|I used my store credit to buy a notebook.|我用商店抵用額買了一本筆記本。|L4
clearance|n.|清倉特賣|ˈklɪrəns|These jackets are on clearance today.|這些外套今天在清倉特賣。|We found the lamp in the clearance section.|我們在清倉區找到那盞燈。|L4
counter|n.|櫃檯|ˈkaʊntɚ|Please pay at the counter.|請到櫃檯付款。|A small bell sits on the counter.|櫃檯上放著一個小鈴鐺。|L2
price match|v.|比價並提供同價|praɪs mætʃ|This store may price match online offers.|這間店可能會比照網路優惠。|Ask whether they can price match the ad.|問問他們能否比照廣告價格。|L5
return policy|n.|退貨規定|rɪˈtɝn ˈpɑləsɪ|Read the return policy before buying it.|買之前先讀退貨規定。|The return policy allows seven days.|退貨規定允許七天內辦理。|L4
size up|phr.|估量；仔細打量|saɪz ʌp|She paused to size up the backpack.|她停下來估量那個背包。|We need to size up the room first.|我們得先估量這個房間。|口語
browse|v.|隨意瀏覽|braʊz|We like to browse at the weekend market.|我們喜歡逛週末市集。|He browsed the book section quietly.|他安靜地瀏覽書籍區。|L3
evaluate|v.|評估|ɪˈvæljuˌet|Evaluate the quality before you decide.|決定前先評估品質。|The class will evaluate each design.|全班會評估每個設計。|L5
commute|v.|通勤|kəˈmjut|My aunt commutes by train every day.|我阿姨每天搭火車通勤。|He commutes across town by bus.|他搭公車穿越市區通勤。|L4
crosswalk|n.|人行穿越道|ˈkrɔsˌwɔk|Wait at the crosswalk for the green light.|在斑馬線等綠燈。|The crosswalk is near the library.|人行穿越道在圖書館附近。|L3
rush hour|n.|尖峰時段|rʌʃ aʊr|The subway is crowded during rush hour.|地鐵在尖峰時段很擁擠。|We left early to avoid rush hour.|我們提早出門以避開尖峰時段。|L4
commuter|n.|通勤者|kəˈmjutɚ|A commuter offered her a seat.|一位通勤者讓座給她。|The station serves many commuters.|這座車站服務許多通勤者。|L4
junction|n.|交會處；路口|ˈdʒʌŋkʃən|Turn left at the next junction.|在下一個路口左轉。|The junction becomes busy after school.|放學後這個路口變得繁忙。|L4
pedal|v.|踩踏板|ˈpɛdəl|Pedal slowly on the wet road.|在濕路上慢慢踩踏板。|She pedaled uphill without stopping.|她不停地踩踏板上坡。|L3
traffic light|n.|交通號誌|ˈtræfɪk laɪt|The traffic light changed to red.|交通號誌變紅了。|Do not cross before the traffic light changes.|交通號誌變換前不要穿越。|L2
cycle lane|n.|自行車道|ˈsaɪkəl len|The cycle lane keeps riders safer.|自行車道讓騎士更安全。|Stay out of the cycle lane when walking.|走路時不要進入自行車道。|L4
carpool|v.|共乘|ˈkɑrˌpul|Three neighbors carpool to work.|三位鄰居共乘去上班。|We can carpool to the game tomorrow.|我們明天可以共乘去比賽。|L4
drop off|phr.|送到；卸下|drɑp ɔf|Mom will drop off my bag at school.|媽媽會把我的包送到學校。|Please drop off the package before noon.|請在中午前送達包裹。|口語
syllabus|n.|課程大綱|ˈsɪləbəs|The syllabus explains each unit.|課程大綱說明每個單元。|I wrote the test dates in my syllabus.|我把考試日期寫在課程大綱上。|L4
elective|n.|選修課|ɪˈlɛktɪv|Photography is my favorite elective.|攝影是我最喜歡的選修課。|She chose an elective about design.|她選了一門設計選修課。|L4
citation|n.|引用資料|saɪˈteɪʃən|Add a citation for every source.|每份資料來源都要加引用。|The teacher checked my citation carefully.|老師仔細檢查我的引用資料。|L5
analyze|v.|分析|ˈænəˌlaɪz|Analyze the graph before answering.|回答前先分析圖表。|We analyzed the results together.|我們一起分析結果。|L4
summarize|v.|摘要；總結|ˈsʌməˌraɪz|Summarize the chapter in three lines.|用三行總結這一章。|He summarized the article clearly.|他清楚地摘要了那篇文章。|L4
peer review|n.|同儕互評|pɪr rɪˈvju|Our essays need peer review today.|我們的作文今天需要同儕互評。|Peer review gave me useful ideas.|同儕互評給了我有用的想法。|L5
rubric|n.|評分規準|ˈrubrɪk|The rubric shows how the project is graded.|評分規準顯示專題如何計分。|Check the rubric before you begin.|開始前先查看評分規準。|L5
seminar|n.|研討課；講座|ˈsɛməˌnɑr|The seminar starts after lunch.|研討課午餐後開始。|We asked questions during the seminar.|我們在研討課中提問。|L4
turn in|phr.|繳交|tɝn ɪn|Turn in your worksheet by Friday.|星期五前繳交學習單。|I forgot to turn in my library book.|我忘了交回圖書館的書。|口語
proofread|v.|校對|ˈprufˌrid|Proofread your email before sending it.|寄出前校對你的電子郵件。|She proofread the report twice.|她校對了報告兩次。|L4
scroll|v.|滑動瀏覽|skrol|Do not scroll while crossing the street.|過馬路時不要滑手機。|I scrolled through the photos slowly.|我慢慢滑過這些照片。|L3
feed|n.|動態消息頁|fid|The update appeared in my feed.|這則更新出現在我的動態消息頁。|Her feed has many art posts.|她的動態消息頁有許多藝術貼文。|L3
hashtag|n.|雜湊標籤|ˈhæʃˌtæɡ|Use one helpful hashtag for the event.|活動使用一個有幫助的標籤即可。|That hashtag helps people find the post.|那個標籤幫助大家找到貼文。|L4
filter|n.|濾鏡|ˈfɪltɚ|This filter makes the photo warmer.|這個濾鏡讓照片更暖色。|She removed the filter from the picture.|她移除了照片的濾鏡。|L3
avatar|n.|頭像|ˈævəˌtɑr|Choose an avatar that does not show your face.|選一個不露臉的頭像。|His avatar is a drawing of a fox.|他的頭像是一隻狐狸插畫。|L4
sign in|phr.|登入|saɪn ɪn|Sign in with a private password.|用私密密碼登入。|I cannot sign in to the school site.|我無法登入學校網站。|口語
reply|v.|回覆|rɪˈplaɪ|Please reply when you have time.|有空時請回覆。|She will reply with a kind message.|她會用親切的訊息回覆。|L2
direct message|n.|私訊|dəˈrɛkt ˈmɛsɪdʒ|Send a direct message instead of sharing it.|不要公開，改傳私訊。|I received a direct message from the club.|我收到社團的私訊。|L4
save file|phr.|儲存檔案|sev faɪl|Save file before closing the app.|關閉應用程式前先儲存檔案。|Remember to save file after editing.|編輯後記得儲存檔案。|口語
viral|adj.|爆紅的；迅速流傳的|ˈvaɪrəl|The video became viral overnight.|這支影片一夜爆紅。|Not every viral post is trustworthy.|不是每篇爆紅貼文都可信。|L4
hesitate|v.|猶豫|ˈhɛzəˌtet|Do not hesitate to ask for help.|別猶豫，開口求助。|She hesitated before making a choice.|她做決定前猶豫了。|L4
anxious|adj.|焦慮的|ˈæŋkʃəs|I felt anxious before the speech.|演講前我感到焦慮。|He looked anxious about the result.|他看起來對結果很焦慮。|L3
sincere|adj.|真誠的|sɪnˈsɪr|Her sincere apology helped us talk.|她真誠的道歉幫助我們交談。|Give a sincere answer, not a quick one.|給真誠的回答，不要敷衍。|L4
trustworthy|adj.|值得信賴的|ˈtrʌstˌwɝðɪ|A trustworthy friend keeps promises.|值得信賴的朋友會守承諾。|Check whether the source is trustworthy.|檢查這個來源是否可信。|L4
respectful|adj.|尊重他人的|rɪˈspɛktfəl|Be respectful when you disagree.|即使不同意也要尊重他人。|Their respectful talk solved the problem.|他們尊重的談話解決了問題。|L4
forgiving|adj.|寬容的|fɚˈɡɪvɪŋ|My brother was forgiving about the mistake.|我哥哥對這個錯誤很寬容。|Try to be forgiving when someone learns.|當別人在學習時，試著寬容。|L4
calm down|phr.|冷靜下來|kɑm daʊn|Take a breath and calm down first.|先深呼吸並冷靜下來。|The teacher helped the class calm down.|老師幫助全班冷靜下來。|口語
reassure|v.|安慰；使安心|ˌriəˈʃʊr|Her smile reassured the new student.|她的微笑使新同學安心。|I reassured him that we had time.|我讓他放心，我們還有時間。|L4
open up|phr.|敞開心扉|ˈopən ʌp|It can take time to open up.|敞開心扉可能需要時間。|He can open up to his older sister.|他能向姐姐敞開心扉。|口語
stand by|phr.|支持；陪伴|stænd baɪ|Good friends stand by each other.|好朋友會彼此支持。|My family will stand by me during the change.|我的家人會在變化期間支持我。|口語
hydrate|v.|補充水分|ˈhaɪˌdret|Hydrate before practice begins.|練習開始前補充水分。|Remember to hydrate on hot days.|炎熱天記得補充水分。|L4
recovery|n.|恢復；康復|rɪˈkʌvərɪ|Sleep is important for recovery.|睡眠對恢復很重要。|His recovery took several weeks.|他的康復花了好幾週。|L4
pulse|n.|脈搏|pʌls|The nurse checked my pulse.|護理師檢查我的脈搏。|Her pulse became steady again.|她的脈搏再次穩定下來。|L4
fatigue|n.|疲勞|fəˈtiɡ|Too little sleep can cause fatigue.|睡眠不足會造成疲勞。|She rested because of fatigue.|她因疲勞而休息。|L5
sneeze|v.|打噴嚏|sniz|Cover your mouth when you sneeze.|打噴嚏時遮住口鼻。|Dust made him sneeze twice.|灰塵讓他打了兩次噴嚏。|L2
chills|n.|發冷|tʃɪlz|Tell an adult if you have chills.|如果發冷，要告訴大人。|She had chills after getting wet.|淋濕後她覺得發冷。|L4
dosage|n.|劑量|ˈdosɪdʒ|Follow the dosage on the label.|遵照標籤上的劑量。|Ask a pharmacist about the dosage.|向藥師詢問劑量。|L5
therapy|n.|治療；復健治療|ˈθɛrəpɪ|The therapy helped his knee move better.|治療幫助他的膝蓋更好活動。|She goes to therapy after the injury.|受傷後她去接受治療。|L5
warm up|phr.|暖身|wɔrm ʌp|Warm up before you run.|跑步前先暖身。|We will warm up with easy stretches.|我們會用簡單伸展暖身。|口語
breathe deeply|phr.|深呼吸|brið ˈdipli|Breathe deeply before the test.|考試前深呼吸。|She can breathe deeply and feel calmer.|她能深呼吸並感到更平靜。|口語
socket|n.|插座|ˈsɑkɪt|The lamp is plugged into the socket.|檯燈插在插座上。|Do not overload one socket.|不要讓一個插座負荷過重。|L3
sponge|n.|海綿|spʌndʒ|Use a sponge to clean the sink.|用海綿清洗水槽。|The sponge is still wet.|這塊海綿還是濕的。|L2
vacuum|v.|用吸塵器清掃|ˈvækjum|Vacuum the rug before guests arrive.|客人到前吸地毯。|I vacuumed the car seats yesterday.|我昨天吸了車子的座椅。|L3
dusty|adj.|滿是灰塵的|ˈdʌstɪ|The old shelf is dusty.|這個舊架子滿是灰塵。|My shoes became dusty outside.|我的鞋子在外面沾滿灰塵。|L3
organize|v.|整理；安排|ˈɔrɡəˌnaɪz|Organize the papers by date.|按日期整理這些文件。|She organized her desk after school.|她放學後整理書桌。|L3
sort out|phr.|整理好；解決|sɔrt aʊt|Let us sort out the recycling.|我們來整理回收物。|I need time to sort out my notes.|我需要時間整理筆記。|口語
wipe down|phr.|擦拭|waɪp daʊn|Wipe down the table after dinner.|晚餐後擦拭桌子。|He will wipe down the wet bench.|他會擦拭濕長椅。|口語
run out|phr.|用完|rʌn aʊt|We will run out of soap this morning.|我們今天早上會用完肥皂。|Do not run out of clean water.|不要讓乾淨水用完。|口語
mend|v.|修補|mɛnd|Grandma can mend a torn shirt.|奶奶會修補破掉的襯衫。|We mended the bag before the trip.|出發前我們修補了袋子。|L4
reusable|adj.|可重複使用的|riˈjuzəbəl|Bring a reusable bottle to school.|帶可重複使用的水瓶到學校。|This reusable bag is strong.|這個可重複使用的袋子很結實。|L4
playlist|n.|播放清單|ˈpleɪˌlɪst|She made a playlist for the trip.|她為旅程做了一份播放清單。|Our playlist has calm songs.|我們的播放清單有平靜的歌。|L3
trailer|n.|預告片|ˈtreɪlɚ|The trailer made us curious about the film.|預告片讓我們對電影很好奇。|We watched the trailer after class.|我們下課後看了預告片。|L3
premiere|n.|首映；首播|prɪˈmɪr|The film premiere is on Friday.|電影首映在星期五。|They dressed up for the premiere.|他們為首映打扮。|L4
backstage|adv.|在後台|ˌbækˈsteɪdʒ|The dancers waited backstage quietly.|舞者安靜地在後台等候。|I met the director backstage.|我在後台見到導演。|L4
stage fright|n.|怯場|steɪdʒ fraɪt|Stage fright made his hands shake.|怯場讓他的手發抖。|She learned ways to manage stage fright.|她學會管理怯場的方法。|L4
curtain|n.|布幕|ˈkɝtən|The curtain rose at seven.|布幕七點升起。|A blue curtain covered the stage.|藍色布幕遮住舞台。|L2
performer|n.|表演者|pɚˈfɔrmɚ|Each performer bowed at the end.|每位表演者最後都鞠躬。|The performer practiced every day.|這位表演者每天練習。|L4
subtitle|n.|字幕|ˈsʌbˌtaɪtəl|Turn on the subtitle to follow the film.|開啟字幕以跟上電影。|The subtitle was easy to read.|這行字幕容易閱讀。|L3
stream|v.|串流播放|strim|We can stream the concert at home.|我們可以在家串流看演唱會。|They streamed the show on a tablet.|他們在平板上串流播放節目。|L4
finale|n.|結尾；壓軸|fɪˈnælɪ|The finale surprised the audience.|壓軸讓觀眾驚喜。|We practiced the finale one more time.|我們再練習一次壓軸段落。|L4
thunder|n.|雷聲|ˈθʌndɚ|Thunder woke the dog at night.|雷聲在夜裡吵醒狗。|We heard thunder far away.|我們聽見遠處的雷聲。|L2
lightning|n.|閃電|ˈlaɪtnɪŋ|Lightning flashed behind the hills.|閃電在山丘後閃過。|Stay indoors when there is lightning.|有閃電時待在室內。|L3
raincoat|n.|雨衣|ˈreɪnˌkot|My yellow raincoat is in the closet.|我的黃色雨衣在衣櫃裡。|Bring a raincoat for the trip.|旅程帶上一件雨衣。|L2
downpour|n.|豪雨|ˈdaʊnˌpɔr|A downpour began after lunch.|午餐後開始下豪雨。|The downpour filled the streets quickly.|豪雨很快讓街道積水。|L4
sunrise|n.|日出|ˈsʌnˌraɪz|We woke early to see the sunrise.|我們早起看日出。|The sunrise painted the sky pink.|日出把天空染成粉紅色。|L3
sunset|n.|日落|ˈsʌnˌsɛt|The beach is beautiful at sunset.|海灘在日落時很美。|We took photos of the sunset.|我們拍了日落的照片。|L3
heatwave|n.|熱浪|ˈhitˌweɪv|The heatwave lasted all week.|這波熱浪持續了一整週。|Schools gave advice during the heatwave.|學校在熱浪期間提供建議。|L4
puddle|n.|水窪|ˈpʌdəl|A child jumped over the puddle.|一個孩子跳過水窪。|The puddle reflected the streetlight.|水窪映出街燈。|L2
slippery|adj.|濕滑的|ˈslɪpərɪ|The path is slippery after rain.|下雨後小徑很濕滑。|Wear shoes with a grip on slippery floors.|在濕滑地面穿有止滑的鞋。|L3
overcast|adj.|陰天的|ˈovɚˌkæst|The sky stayed overcast all morning.|天空整個上午都陰陰的。|An overcast day can still be pleasant.|陰天仍然可以很舒適。|L4
`;

const TOPICS = ['飲食點餐','購物消費','交通旅遊','學校學習','社群網路','情緒個性','健康身體','居家日常','娛樂休閒','天氣環境'];
const bold = (text, word) => { const i=text.toLowerCase().indexOf(word.toLowerCase()); if(i<0) throw new Error(`例句缺少單字：${word}`); return `${text.slice(0,i)}<strong>${text.slice(i,i+word.length)}</strong>${text.slice(i+word.length)}`; };
export const DECEMBER_WORDS = RAW.trim().split('\n').map((line,index) => { const [word,partOfSpeech,zh,kk,example,exampleZh,example2,exampleZh2,level]=line.split('|'); return {word,partOfSpeech,zh,phonetic:`/${kk}/`,example:bold(example,word),exampleZh,example2:bold(example2,word),exampleZh2,topic:TOPICS[Math.floor(index/10)],level,levelNote:'編輯估級',audioId:String(501+index),batch:'2026-12',availableFrom:'2026-12-01'}; });

const NARRATIVES = [
['The Soup for the Rainy Day',`On a rainy Saturday, Leo wanted to cook for his mother, who had been busy all week. He found a handwritten recipe for vegetable soup. At first he held the whisk like a paintbrush and spilled water beside the saucepan. His grandmother laughed kindly, then showed him how to use chopsticks to taste a small carrot safely.

Leo learned to simmer the soup instead of making it boil too hard. Soon a savory aroma filled the kitchen. He wanted to add every spice, but his grandmother suggested a little at a time. Together they chose a fresh garnish and watched the colors brighten on top.

When his mother came home, Leo served homemade soup with bread. There was leftover soup, so he packed it for her lunch. She said the best part was seeing him whip up dinner with care. Leo agreed to make the recipe again, without splashing the floor.`,`下雨的週六，Leo想替忙了一週的媽媽做菜。他找到手寫 recipe。起初他把 whisk 像畫筆一樣拿著，還把水灑在 saucepan 旁。奶奶教他用 chopsticks 安全地試吃胡蘿蔔。

Leo學會讓湯 simmer，而不是煮得太滾。廚房充滿 savory 的 aroma。他想加所有香料，奶奶建議少量慢慢來。他們一起選新鮮 garnish。

媽媽回家時，Leo端上 homemade 湯和麵包。還有 leftover，所以他替媽媽裝午餐。媽媽最喜歡看他用心 whip up 晚餐。`],
['The Jacket with Two Prices',`At the weekend market, Nia found a blue jacket she liked at an outlet stall. A barcode hung from the sleeve, but the counter sign showed a different number. Before paying, she asked for an invoice and calmly explained the mismatch. The seller thanked her for noticing instead of rushing the sale.

The jacket was on clearance, yet Nia still wanted to evaluate whether it was useful. She checked the return policy and learned that it could only be exchanged for store credit. Her brother told her to size up the pockets, zipper, and lining. They continued to browse instead of deciding immediately.

At another stall, Nia saw the same jacket in an online ad. The first seller agreed to price match it. Nia chose the jacket because it fit her needs, not only because it was cheap. Shopping felt easier when she compared facts rather than trusting the first price.`,`週末市集裡，Nia在 outlet 攤位看到藍外套。袖子掛著 barcode，但 counter 告示是另一個價格。付款前她索取 invoice，冷靜指出差異。

外套正在 clearance，Nia仍想 evaluate 是否實用。她讀 return policy，知道只能換 store credit。哥哥叫她先 size up 口袋、拉鍊和內裡。他們繼續 browse。

另一攤網路廣告也有同款。第一位賣家同意 price match。Nia買下外套是因為需要，不只是便宜。`],
['The Longer Way Home',`Mason usually began his commute with a bicycle ride, but Monday morning brought a traffic jam near school. At the first crosswalk, a commuter pointed toward a safer cycle lane. Mason followed it until road repair blocked the usual junction. For a moment, he worried he would be late.

It was nearly rush hour, and cars pressed close to the curb. Mason slowed down, watched the traffic light, and decided to pedal beside a group of riders. One student said she had been dropped off too far away because her family could not carpool. They chose to travel together for the last few streets.

At school, Mason learned that the bus had also been delayed. He wrote down where families could safely drop off students on another morning. Instead of feeling upset, he drew a map of the new path and shared it with the teacher. The longer route was not his favorite, but it had turned a difficult trip into a safer arrival for everyone.`,`Mason平常騎車 commute，週一早上學校附近卻有 traffic jam。在第一個 crosswalk，一位 commuter 指向安全的 cycle lane。他騎到道路施工擋住原本 junction。

正值 rush hour，車子靠近路邊。他放慢速度，看著 traffic light，決定和騎士一起 pedal。有學生說家人無法 carpool，所以把她 drop off 得太遠。

到校後，Mason發現公車也延誤。他畫出新路線分享。較長的路不是最愛，卻讓大家有安全的 arrival。`],
['The Report That Became Better',`For her history elective, Imani had to prepare a report about a local bridge. The syllabus listed a seminar at the library, so she went with a notebook full of questions. She decided to analyze old photos, then summarize the most important changes in the town.

Her first page had no clear order. A classmate suggested an outline. During peer review, another student noticed that one quotation needed a citation. Imani opened the rubric and realized that proofread meant more than checking spelling; it meant checking whether every claim had support.

By Thursday, Imani was ready to turn in a stronger report. Before class, she read each paragraph aloud and moved one photograph beside the explanation it supported for readers at home. The seminar had given her facts, and her classmates had given her a better method. When the teacher returned the papers, Imani smiled and began planning her next project.`,`Imani的歷史 elective 要寫地方橋梁報告。syllabus 列出圖書館 seminar，她決定 analyze 老照片，再 summarize 小鎮的變化。

第一頁沒有清楚順序。同學建議做 outline。peer review 時，另一位同學發現引文要有 citation。Imani打開 rubric，明白 proofread 不只是檢查拼字。

星期四，她準備好 turn in 更完整報告。seminar 給她事實，同學給她方法。`],
['A Post Worth Correcting',`While waiting for the bus, Taro began to scroll through his feed and saw a short video from the art club. The bright filter made the room look magical, and a hashtag claimed the club had won a national prize. Taro almost shared it, but the avatar on the account looked unfamiliar.

He chose to sign in to the club website instead. There he found a direct message from the teacher explaining that the prize was only a local nomination. Taro wrote a polite reply to the student who had made the post. He asked whether the caption could be changed before it became viral.

The student thanked him and used the correct wording. They both agreed to save file copies of the new poster before publishing it. Taro learned that checking a message did not have to be embarrassing. A calm reply could protect the club's work and still let everyone celebrate.`,`等公車時，Taro開始 scroll 他的 feed，看到美術社短片。filter 很夢幻，hashtag 卻說社團得全國獎。他覺得帳號 avatar 很陌生。

他 sign in 社團網站，看到老師的 direct message：那只是地方提名。他禮貌 reply 發文同學，問能否在訊息變 viral 前改正。

同學感謝他，兩人同意先 save file 新海報再發布。平靜回覆能保護社團成果。`],
['The Honest Conversation',`After a group presentation, June felt anxious because she had forgotten an important line. She did not want her partner to think she was angry, so she chose not to hesitate. Instead, she asked if they could talk somewhere quiet.

June gave a sincere apology for speaking too fast. Her partner was respectful and said the project was still good. That response helped June calm down. She began to open up about how much she worried about mistakes. Her partner reassured her that being prepared did not mean being perfect.

They made a plan for the next presentation. June would practice first, and her partner would stand by her if she lost her place. Before they left, her partner tried to reassure June that a pause on stage was not the end of the world. The conversation made their friendship feel more trustworthy. June also decided to be forgiving toward herself.`,`June因忘了一句台詞而 anxious。她不想讓搭檔誤會，決定不再 hesitate，請對方到安靜處談談。

June給出 sincere 道歉。搭檔很 respectful，讓她 calm down。她開始 open up 說自己多怕犯錯，搭檔 reassure 她。

他們約好下次June先練習，搭檔會 stand by 她。這段談話讓友誼更 trustworthy，June也決定 forgiving 地對待自己。`],
['The Practice That Stopped Early',`During a hot practice, Omar tried to warm up quickly because he wanted extra time to shoot baskets. His coach reminded everyone to hydrate, but Omar only took a small sip. After fast runs, he felt fatigue and noticed that his pulse was racing. He also began to sneeze in the dusty gym.

The coach asked him to sit down and breathe deeply. Omar worried that stopping would disappoint the team, yet the coach explained that recovery was part of training. When Omar mentioned chills, the coach called his parent and suggested checking the dosage of the medicine he had taken.

Omar rested at home and returned only after he felt well. He learned that therapy and careful rest can help after an injury or illness, but should be guided by adults and health professionals. His parent helped him make a small water plan for the next school day. At the next practice, he warmed up slowly, rested between drills, and drank water.`,`練球時，Omar想快點 warm up。教練提醒大家 hydrate，他卻只喝一小口。他感到 fatigue，pulse 很快，還在有灰塵的體育館 sneeze。

教練要他 breathe deeply，說 recovery 也是訓練。他提到 chills，教練打給家長，建議確認藥物 dosage。

Omar休息好才回來。他明白 therapy 與休息要有大人和專業人員協助。`],
['The Shelf by the Window',`When Hana opened the closet, a dusty smell rushed out. One shelf leaned to the side, and the lamp cord was stretched toward a crowded socket. She decided to organize the space before her cousin arrived. First, she used a sponge to wipe down the window ledge.

Then Hana asked her brother to vacuum the rug while she chose to sort out old papers. They discovered they could run out of storage boxes, so they decided to mend a torn basket instead of buying another one. Her mother brought a reusable bag for clothes they no longer used. Hana kept only the drawings and letters that still mattered to her and wrote a date on each saved folder.

By evening, the shelf stood straight and the floor was clear. Hana moved the lamp to a safer socket and labeled each basket. The room had not become perfect, but every object finally had a place.`,`Hana打開衣櫃時聞到 dusty 味道。一個 shelf 歪向一邊，檯燈線拉到擁擠 socket。她決定 organize 空間，先用 sponge wipe down 窗台。

哥哥 vacuum 地毯，她 sort out 文件。他們發現箱子 run out，就 mend 破籃子。媽媽拿 reusable 袋子裝舊衣。

傍晚，架子擺正、地板清空。Hana把燈換到安全 socket，每樣東西終於有地方放。`],
['The Last Rehearsal',`On the night of the school premiere, Mei waited backstage with a playlist playing softly from her phone. The trailer had made everyone excited, but now she felt stage fright whenever she looked at the curtain. Her friend, another performer, reminded her to focus on the first line instead of the crowd.

When the curtain rose, Mei followed the subtitle on a small monitor during one difficult scene. Halfway through, a prop rolled away, and she nearly laughed. The other performer quietly moved it aside, and the story continued.

After the final song, the finale arrived sooner than Mei expected. She bowed with the group and felt the room fill with warm applause. Her teacher told the cast that every small mistake had disappeared inside the feeling of the scene. At home, her family chose to stream a recording later, not to find mistakes, but to remember how far she had come.`,`premiere 那晚，Mei在 backstage 等候，手機 playlist 輕輕播放。trailer 讓大家興奮，但她看 curtain 就覺得 stage fright。另一位 performer 提醒她專注第一句。

curtain 升起後，Mei看小螢幕 subtitle。中途道具滾走，搭檔安靜移開，演出繼續。

finale 到了，她和大家鞠躬。回家後家人 stream 錄影，記得她走了多遠。`],
['The Walk After the Storm',`An overcast sky covered the town all morning, so Mina packed a raincoat before walking to her aunt's house. Near the park, distant thunder became louder and lightning flashed above the trees. Mina waited under a shop shelter rather than hurrying across the street.

Soon a downpour washed leaves into every puddle. The pavement turned slippery, and Mina was glad she had worn shoes with good grip. Her aunt called to say the weather report warned of a heatwave later in the week, which felt strange after heavy rain.

When the storm passed, Mina continued her walk. She noticed that the air smelled clean and that the small birds had returned to the trees. Clouds opened just in time for a quiet sunset, and she thought about waking early for sunrise the next day. Changing plans for weather was not a failure; it was a sensible way to care for herself.`,`早上天空 overcast，Mina帶了 raincoat。公園附近，thunder 越來越大，lightning 閃過。她在店家等候。

不久下起 downpour，葉子沖進 puddle，路面變 slippery。阿姨說本週後面會有 heatwave。

暴風雨後，雲在 sunset 前裂開。Mina想隔天早起看 sunrise。因天氣改變計畫，是照顧自己的方法。`]
];
export const DECEMBER_STORIES=NARRATIVES.map(([title,en,zh],index)=>({id:String(51+index),title,englishParagraphs:en.split('\n\n'),chineseParagraphs:zh.split('\n\n'),wordIds:DECEMBER_WORDS.slice(index*10,index*10+10).map(w=>w.audioId),batch:'2026-12',availableFrom:'2026-12-01'}));
