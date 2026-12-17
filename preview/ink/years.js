const presidents=[
 ['蔡元培','Cai Yuanpei','1928 – 1940'],['朱家驊','Chu Chia-hua','1940 – 1957'],['胡適','Hu Shih','1958 – 1962'],['王世杰','Wang Shih-chieh','1962 – 1970'],['錢思亮','Chien Shih-liang','1970 – 1983'],['吳大猷','Wu Ta-you','1983 – 1994'],['李遠哲','Yuan T. Lee','1994 – 2006'],['翁啟惠','Chi-Huey Wong','2006 – 2016'],['廖俊智','James C. Liao','2016 – 2026'],['陳建仁','Chen Chien-jen','2026 –']
];
const years=[
[1928,0,'上海','Shanghai','一紙特任狀','A letter of appointment','四月，蔡元培受命為首任院長。六月九日，第一次院務會議在上海召開，中央研究院宣告成立。','In April, Cai Yuanpei was named the first president. On June 9, the Academy announced its founding at its first meeting in Shanghai.','ch1_01_caiyuanpei_appointment.png','蔡元培特任狀','Letter of appointment'],
[1935,0,'南京','Nanjing','走進南京的院門','A doorway in Nanjing','從上海的第一次院務會議，到南京的總辦事處。照片留下了屋簷、石階，還有那扇研究人員曾經走過的門。','Seven years after the first meeting in Shanghai, this photograph recorded the tiled roof and stone steps of the central office in Nanjing.','ch1_02_hq_building_nanjing1935.jpg','南京總辦事處','The central office in Nanjing'],
[1948,1,'南京','Nanjing','第一屆院士','The first Academicians','八十一位學者當選首屆院士。第一次院士會議在南京舉行，留下了這張合影。','Eighty-one scholars were elected to the first class of Academicians. This group portrait recalls their first convocation in Nanjing.','ch4_01_academicians_1948.jpg','第一次院士會議合影','First Convocation of Academicians'],
[1949,1,'楊梅','Yangmei','車站旁的研究室','Beside the railway','中研院遷臺，史語所與數學所先行抵達。楊梅車站旁的倉庫收存圖書文物，研究人員就在箱籠之間工作。','The institutes of History and Philology and Mathematics moved to Taiwan. In a warehouse by Yangmei station, scholars worked among crates of books and artifacts.','ch1_03_yangmei_warehouse.jpg','楊梅車站倉庫','The warehouse at Yangmei station'],
[1954,1,'南港','Nangang','庫房裡的圖書室','A library in a storehouse','七月，史語所倉庫在四分溪畔落成，兼作圖書室。十二月十五日，中研院開始在南港辦公。','The first office building in Nangang was a storehouse that doubled as a library. The Academy began work here on December 15.','ch2_01_yls_warehouse_1954.jpg','南港第一棟辦公建築','First office building in Nangang'],
[1961,2,'南港','Nangang','往舊莊的班車','The bus to Jiuzhuang','山腳下還是大片水田。胡適向公路局爭取，臺北東站到舊莊有了定期班車，研究人員多了一條上班的路。','Paddies spread beneath the hills. At Hu Shih’s urging, a scheduled bus began running between Taipei East Station and Jiuzhuang.','ch2_04_campus_view_1961.jpg','一九六一年的南港院區','Nangang campus in 1961'],
[1968,3,'南港','Nangang','大門移了，樓沒動','A gate moves outward','南港通往中研院的道路拓寬，大門跟著往外移。一直在院牆外的經濟所，這下子進了院區。','As the road widened, the main gate moved outward. The Institute of Economics suddenly found itself inside the campus, without moving at all.','ch5_01_gate_widened_1968.jpg','道路拓寬後的舊大門','The old gate after road widening'],
[1972,4,'南港','Nangang','數學所有了新樓','A home for mathematics','當年在昆明籌備、隨院遷臺的數學所，在南港有了新大樓。紅磚牆與一列列窄窗，改變了山腳下的天際線。','First organized in Kunming, the Institute of Mathematics gained a new building in Nangang. Its brick façade and narrow windows changed the skyline.','ch6_01_math_building_1972.jpg','數學所舊研究大樓','Former Mathematics Building'],
[1984,5,'南港','Nangang','物理館落成','The Physics Building','繼前一年化學館落成，物理館也加入南港院景。看看窗戶與樓層，三十年前的第一座庫房已很難想像。','A year after the Chemistry Building, the Physics Building opened. Thirty years had passed since the first storehouse.','ch6_03_physics_building_1984.jpg','物理館','Physics Building'],
[1999,6,'南港','Nangang','院徽裡的三門學問','Inside the emblem','九月一日，新院徽啟用。仔細看，甲骨文、電子運行軌跡與 DNA 雙螺旋，讓三大學組在方寸間相遇。','The new emblem debuted on September 1. Oracle bone script, an electron orbit and a DNA helix brought the three divisions together.','@campus-aerial.jpg','南港院區當代空拍，非當年影像','Present-day aerial view of Nangang'],
[2010,7,'南港','Nangang','從籌備處到天文所','An institute for astronomy','一九九三年開始籌備，十七年後，天文及天文物理研究所正式成立。九年後，這群人的目光將抵達遙遠的星系。','Seventeen years after preparations began, the Institute of Astronomy and Astrophysics formally opened. Nine years later its work would reach a distant galaxy.','@campus-lawn.jpg','南港院區草坪，當代配圖','Present-day campus lawn'],
[2019,8,'南港・國際合作','Nangang and the world','看見黑洞的影子','A black hole’s shadow','四月十日，天文所參與的事件視界望遠鏡國際團隊公布首張黑洞影像。從南港向外看，視線抵達了 M87 星系。','On April 10, the Event Horizon Telescope collaboration, including Academia Sinica astronomers, unveiled the first image of a black hole in galaxy M87.','@campus-aerial.jpg','南港院區當代空拍','Present-day aerial view of Nangang'],
[2026,9,'南港','Nangang','院長交接','A new presidency','六月十八日，廖俊智在交接典禮上送給陳建仁一碗擔仔麵，象徵傳承。六月二十一日，陳建仁受任為第十三任院長。','At the June 18 ceremony, James Liao passed a bowl of danzai noodles to Chen Chien-jen, a symbol of passing on responsibility. Chen’s term began June 21.','@campus-aerial.jpg','南港院區當代空拍','Present-day aerial view of Nangang'],
[2028,-1,'南港','Nangang','百年，回望四分溪','A century by the hills','從一間兼作圖書室的庫房，到眼前的南港院區。回到一九六一年的山腳下，還認得出同一片山嗎？','From a storehouse library to the campus below. Look back at the valley in 1961. Can you still trace the same hills?','@campus-aerial.jpg','百年展望，以今日院區實景呈現','Centennial outlook · campus today']
];
const historySource='https://anniversary.sinica.edu.tw/history/';
const eventSource=y=>y===2019?'https://www.sinica.edu.tw/news_content/55/915':y===2026?'https://www.sinica.edu.tw/news_content/55/3832':y===2028?'https://anniversary.sec.sinica.edu.tw/tpe70/':historySource;
const imagePath=r=>r[8][0]==='@'?'assets/img/photos/'+r[8].slice(1):'assets/img/history/'+r[8];
const handovers=[
 ['ch6_04_leeyuant_handover_1994.jpg','1994','李遠哲接任院長','Yuan T. Lee takes office'],
 ['ch6_05_wong_handover_2006.jpg','2006','翁啟惠接任院長','Chi-Huey Wong takes office'],
 ['ch6_06_liao_handover_2016.jpg','2016','廖俊智接任院長','James C. Liao takes office'],
 ['event5.jpg','2026','陳建仁接任院長','Chen Chien-jen takes office'],
 ['event13.jpg','2026','一碗擔仔麵，接下這副擔子','A bowl of noodles marks the handover']
];
const albums=(()=>{
const archivePhotos={
102:["album102.jpg", "1929", "史語所遷入靜心齋", "History and Philology at Jingxin Studio", "1"],
103:["album103.jpg", "1930", "蔡元培與基金會董事合影", "Cai Yuanpei with the board", "1"],
104:["album104.jpg", "1930s", "氣象所的氣象臺", "The weather observatory", "1"],
105:["album105.jpg", "1934", "史語所遷入南京", "History and Philology moves to Nanjing", "1"],
107:["album107.jpg", "1935", "總辦事處新樓落成", "New headquarters in Nanjing", "1"],
109:["album109.jpg", "1937–45", "史語所戰時遷往四川", "Wartime relocation to Sichuan", "1"],
112:["album112.jpg", "1946", "上海在君實驗館", "The laboratory in Shanghai", "1"],
113:["album113.jpg", "1948", "南京數理化研究中心", "The science center in Nanjing", "1"],
200:["album200.jpg", "1954", "朱家驊寫給胡適的信", "Chu writes to Hu Shih", "2"],
203:["album203.jpg", "1954", "胡適探訪倉庫工地", "Hu Shih visits the building site", "2"],
205:["album205.jpg", "1955", "屏東排灣族田野調查", "Fieldwork with the Paiwan", "2"],
208:["album208.jpg", "1957", "數學所圖書室", "Mathematics library", "2"],
209:["album209.jpg", "1957", "數學所計算機室", "Mathematics computing room", "2"],
213:["album213.jpg", "1959", "胡適與冠軍籃球隊", "Hu Shih with the champions", "2"],
217:["album217.jpg", "1960", "胡適在學術合作會議演講", "Hu Shih addresses a conference", "2"],
223:["album223.jpg", "1961", "南港專線通車典禮", "A new bus route to Nangang", "2"],
228:["album228.jpg", "1962", "王世杰就職典禮", "Wang Shih-chieh takes office", "2"],
304:["album304.jpg", "1966", "科學研討會", "Science symposium", "3"],
306:["album306.jpg", "1967", "王世杰出席臺灣經濟發展會議", "Economic development conference", "3"],
313:["album313.jpg", "1970", "錢思亮宣誓就職", "Chien Shih-liang takes the oath", "3"],
319:["album319.jpg", "1973", "地震研究大樓破土", "Seismology groundbreaking", "3"],
403:["album403.jpg", "1974", "錢思亮投票選院士", "Chien casts his ballot", "4"],
418:["album418.jpg", "1983", "吳大猷接任院長", "Wu Ta-you takes office", "4"],
501:["album501.jpg", "1984", "吳大猷主持物理所落成典禮", "Opening of the Physics Building", "5"],
504:["album504.jpg", "1985", "吳大猷巡視生醫所工地", "Wu visits the biomedical site", "5"],
601:["album601.jpg", "1994", "李遠哲首次主持院士會議", "Lee chairs his first convocation", "6"],
616:["album616.jpg", "1998–", "與院長喝咖啡", "Coffee with the president", "6"],
617:["album617.jpg", "1998", "李遠哲指示調整太極雕塑", "Lee directs a sculpture adjustment", "6"],
620:["album620.jpg", "1999", "李遠哲投入九二一災後重建", "Earthquake recovery work", "6"],
720:["album720.jpg", "2007", "翁啟惠討論生技園區開發案", "Planning the biotechnology park", "7"],
804:["album804.jpg", "2014", "翁啟惠獲沃爾夫化學獎", "Wolf Prize in Chemistry", "8"],
809:["album809.jpg", "2015", "跨洲天文層峰會", "International astronomy summit", "8"],
823:["album823.jpg", "2016", "廖俊智接任院長", "James C. Liao takes office", "8"],
826:["album826.jpg", "2016", "曹永和文庫捐贈典禮", "Donation of the Ts’ao collection", "8"],
827:["album827.jpg", "2016", "資料科學學位學程成立", "Data science program launched", "8"],
};
const scenePrint=i=>[years[i][8],String(years[i][0]),years[i][9],years[i][10]];
return [
 [scenePrint(0),102,103,104],
 [105,scenePrint(1),107,109],
 [112,113,scenePrint(2)],
 [scenePrint(3),['ch1_04_yangmei_working.jpg','1949','箱籠間的研究工作','Working among the crates'],200,203],
 [scenePrint(4),205,208,209],
 [213,['lab1959.jpg','1959','動物所實驗室','Zoology laboratory'],217,223],
 [228,304,306,scenePrint(6)],
 [313,scenePrint(7),319,403],
 [418,501,scenePrint(8),504],
 [handovers[0],601,617,620],
 [handovers[1],720,804,809],
 [823,826,827],
 [handovers[3],['event10.jpg','2026','陳建仁於交接典禮致詞','Chen addresses the ceremony'],handovers[4]],[]
].map(list=>list.map(x=>archivePhotos[x]||x));
})();
