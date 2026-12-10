export type CityProfile = 'taipei' | 'newtaipei' | 'taichung' | 'standard';

export type CityEntry = {
  id: string;
  en: string;
  zh: string;
  profile: CityProfile;
};

export type Selection = {
  cityId: string;
  cityEn: string;
  cityZh: string;
  districtEn: string;
  districtZh: string;
};

export const cityList: CityEntry[] = [
  { id: 'taipei', en: 'Taipei City', zh: '臺北市', profile: 'taipei' },
  { id: 'newtaipei', en: 'New Taipei City', zh: '新北市', profile: 'newtaipei' },
  { id: 'taoyuan', en: 'Taoyuan City', zh: '桃園市', profile: 'standard' },
  { id: 'taichung', en: 'Taichung City', zh: '臺中市', profile: 'taichung' },
  { id: 'tainan', en: 'Tainan City', zh: '臺南市', profile: 'standard' },
  { id: 'kaohsiung', en: 'Kaohsiung City', zh: '高雄市', profile: 'standard' },
  { id: 'keelung', en: 'Keelung City', zh: '基隆市', profile: 'standard' },
  { id: 'hsinchu-city', en: 'Hsinchu City', zh: '新竹市', profile: 'standard' },
  { id: 'hsinchu-county', en: 'Hsinchu County', zh: '新竹縣', profile: 'standard' },
  { id: 'miaoli', en: 'Miaoli County', zh: '苗栗縣', profile: 'standard' },
  { id: 'changhua', en: 'Changhua County', zh: '彰化縣', profile: 'standard' },
  { id: 'nantou', en: 'Nantou County', zh: '南投縣', profile: 'standard' },
  { id: 'yunlin', en: 'Yunlin County', zh: '雲林縣', profile: 'standard' },
  { id: 'chiayi-city', en: 'Chiayi City', zh: '嘉義市', profile: 'standard' },
  { id: 'chiayi-county', en: 'Chiayi County', zh: '嘉義縣', profile: 'standard' },
  { id: 'pingtung', en: 'Pingtung County', zh: '屏東縣', profile: 'standard' },
  { id: 'yilan', en: 'Yilan County', zh: '宜蘭縣', profile: 'standard' },
  { id: 'hualien', en: 'Hualien County', zh: '花蓮縣', profile: 'standard' },
  { id: 'taitung', en: 'Taitung County', zh: '臺東縣', profile: 'standard' },
  { id: 'penghu', en: 'Penghu County', zh: '澎湖縣', profile: 'standard' },
  { id: 'kinmen', en: 'Kinmen County', zh: '金門縣', profile: 'standard' },
  { id: 'lienchiang', en: 'Lienchiang County', zh: '連江縣', profile: 'standard' },
];

// "En Zh" pairs separated by | — parsed once at module load
const districtData: Record<string, string> = {
  taipei: 'Zhongzheng 中正|Wanhua 萬華|Datong 大同|Zhongshan 中山|Songshan 松山|Da\u2019an 大安|Xinyi 信義|Neihu 內湖|Nangang 南港|Shilin 士林|Beitou 北投|Wenshan 文山',
  newtaipei: 'Banqiao 板橋|Sanchong 三重|Zhonghe 中和|Yonghe 永和|Xinzhuang 新莊|Xindian 新店|Shulin 樹林|Yingge 鶯歌|Sanxia 三峽|Tamsui 淡水|Xizhi 汐止|Ruifang 瑞芳|Tucheng 土城|Luzhou 蘆洲|Wugu 五股|Taishan 泰山|Linkou 林口|Shenkeng 深坑|Shiding 石碇|Pinglin 坪林|Sanzhi 三芝|Shimen 石門|Bali 八里|Pingxi 平溪|Shuangxi 雙溪|Gongliao 貢寮|Jinshan 金山|Wanli 萬里|Wulai 烏來',
  taoyuan: 'Taoyuan 桃園|Zhongli 中壢|Daxi 大溪|Yangmei 楊梅|Luzhu 蘆竹|Dayuan 大園|Guishan 龜山|Bade 八德|Longtan 龍潭|Pingzhen 平鎮|Xinwu 新屋|Guanyin 觀音|Fuxing 復興',
  taichung: 'Central 中區|East 東區|South 南區|West 西區|North 北區|Xitun 西屯|Nantun 南屯|Beitun 北屯|Fengyuan 豐原|Dali 大里|Taiping 太平|Qingshui 清水|Shalu 沙鹿|Dajia 大甲|Dongshi 東勢|Wuqi 梧棲|Wuri 烏日|Shengang 神岡|Tanzi 潭子|Houli 后里|Xinshe 新社|Shigang 石岡|Waipu 外埔|Da\u2019an 大安|Dadu 大肚|Longjing 龍井|Wufeng 霧峰|Heping 和平|Daya 大雅',
  tainan: 'West Central 中西|East 東區|South 南區|North 北區|Anping 安平|Annan 安南|Yongkang 永康|Guiren 歸仁|Xinhua 新化|Zuojhen 左鎮|Yujing 玉井|Nanxi 楠西|Nanhua 南化|Rende 仁德|Guanmiao 關廟|Longqi 龍崎|Guantian 官田|Madou 麻豆|Jiali 佳里|Xigang 西港|Qigu 七股|Jiangjun 將軍|Xuejia 學甲|Beimen 北門|Xinying 新營|Houbi 後壁|Baihe 白河|Dongshan 東山|Liujia 六甲|Xiaying 下營|Liuying 柳營|Yanshui 鹽水|Shanhua 善化|Danei 大內|Shanshang 山上|Xinshi 新市|Anding 安定',
  kaohsiung: 'Yancheng 鹽埕|Gushan 鼓山|Zuoying 左營|Nanzi 楠梓|Sanmin 三民|Xinxing 新興|Qianjin 前金|Lingya 苓雅|Qianzhen 前鎮|Cijin 旗津|Xiaogang 小港|Fengshan 鳳山|Linyuan 林園|Daliao 大寮|Dashu 大樹|Dashe 大社|Renwu 仁武|Niaosong 鳥松|Gangshan 岡山|Qiaotou 橋頭|Yanchao 燕巢|Tianliao 田寮|Alian 阿蓮|Luzhu 路竹|Hunei 湖內|Jieding 茄萣|Yong\u2019an 永安|Mituo 彌陀|Ziguan 梓官|Qishan 旗山|Meinong 美濃|Shanlin 杉林|Neimen 內門|Liugui 六龜|Jiaxian 甲仙|Taoyuan 桃源|Maolin 茂林|Namasia 那瑪夏',
  keelung: 'Zhongzheng 中正|Qidu 七堵|Nuannuan 暖暖|Ren\u2019ai 仁愛|Zhongshan 中山|Anle 安樂|Xinyi 信義',
  'hsinchu-city': 'East 東區|North 北區|Xiangshan 香山',
  'hsinchu-county': 'Zhubei 竹北|Guanxi 關西|Xinpu 新埔|Hukou 湖口|Xinfeng 新豐|Zhudong 竹東|Hengshan 橫山|Jianshi 尖石|Beipu 北埔|Baoshan 寶山|Emei 峨眉|Qionglin 芎林|Wufeng 五峰',
  miaoli: 'Miaoli 苗栗|Zaoqiao 造橋|Yuanli 苑裡|Tongxiao 通霄|Zhunan 竹南|Toufen 頭份|Houlong 後龍|Zhuolan 卓蘭|Dahu 大湖|Gongguan 公館|Tongluo 銅鑼|Nanzhuang 南庄|Touwu 頭屋|Sanyi 三義|Xihu 西湖|Shitan 獅潭|Sanwan 三灣|Tai\u2019an 泰安',
  changhua: 'Changhua 彰化|Yuanlin 員林|Hemei 和美|Lukang 鹿港|Xihu 溪湖|Erlin 二林|Tianzhong 田中|Beidou 北斗|Huatan 花壇|Fenyuan 芬園|Dacun 大村|Yongjing 永靖|Shengang 伸港|Xianxi 線西|Fuxing 福興|Xiushui 秀水|Puxin 埔心|Puyan 埔鹽|Dacheng 大城|Fangyuan 芳苑|Zhutang 竹塘|Shetou 社頭|Ershui 二水|Tianwei 田尾|Pitou 埤頭|Xizhou 溪州',
  nantou: 'Nantou 南投|Puli 埔里|Caotun 草屯|Zhushan 竹山|Jiji 集集|Mingjian 名間|Lugu 鹿谷|Zhongliao 中寮|Yuchi 魚池|Guoxing 國姓|Shuili 水里|Xinyi 信義|Ren\u2019ai 仁愛',
  yunlin: 'Douliu 斗六|Dounan 斗南|Huwei 虎尾|Xiluo 西螺|Tuku 土庫|Beigang 北港|Gukeng 古坑|Dapi 大埤|Citong 莿桐|Linnei 林內|Erlun 二崙|Lunbei 崙背|Mailiao 麥寮|Dongshi 東勢|Baozhong 褒忠|Taisi 台西|Yuanchang 元長|Sihu 四湖|Kouhu 口湖|Shuilin 水林',
  'chiayi-city': 'East 東區|West 西區',
  'chiayi-county': 'Taibao 太保|Puzi 朴子|Budai 布袋|Dalin 大林|Minxiong 民雄|Xikou 溪口|Xingang 新港|Liujiao 六腳|Dongshi 東石|Yizhu 義竹|Lucao 鹿草|Shuishang 水上|Zhongpu 中埔|Zhuqi 竹崎|Meishan 梅山|Fanlu 番路|Dapu 大埔|Alishan 阿里山',
  pingtung: 'Pingtung 屏東|Chaozhou 潮州|Donggang 東港|Hengchun 恆春|Wandan 萬丹|Changzhi 長治|Linluo 麟洛|Jiuru 九如|Ligang 里港|Yanpu 鹽埔|Gaoshu 高樹|Wanluan 萬巒|Neipu 內埔|Zhutian 竹田|Xinpi 新埤|Fangliao 枋寮|Xinyuan 新園|Kanding 崁頂|Linbian 林邊|Nanzhou 南州|Jiadong 佳冬|Liuqiu 琉球|Checheng 車城|Manzhou 滿州|Fangshan 枋山|Wutai 霧台|Majia 瑪家|Taiwu 泰武|Laiyi 來義|Chunri 春日|Shizi 獅子|Mudan 牡丹|Sandimen 三地門',
  yilan: 'Yilan 宜蘭|Luodong 羅東|Su\u2019ao 蘇澳|Toucheng 頭城|Jiaoxi 礁溪|Zhuangwei 壯圍|Yuanshan 員山|Dongshan 冬山|Wujie 五結|Sanxing 三星|Datong 大同|Nan\u2019ao 南澳',
  hualien: 'Hualien 花蓮|Fenglin 鳳林|Yuli 玉里|Xincheng 新城|Ji\u2019an 吉安|Shoufeng 壽豐|Guangfu 光復|Fengbin 豐濱|Ruisui 瑞穗|Fuli 富里|Xiulin 秀林|Wanrong 萬榮|Zhuoxi 卓溪',
  taitung: 'Taitung 臺東|Chenggong 成功|Guanshan 關山|Beinan 卑南|Dawu 大武|Taimali 太麻里|Donghe 東河|Changbin 長濱|Luye 鹿野|Chishang 池上|L\u00fcdao 綠島|Yanping 延平|Haiduan 海端|Daren 達仁|Jinfeng 金峰|Lanyu 蘭嶼',
  penghu: 'Magong 馬公|Huxi 湖西|Baisha 白沙|Xiyu 西嶼|Wang\u2019an 望安|Qimei 七美',
  kinmen: 'Jincheng 金城|Jinhu 金湖|Jinsha 金沙|Jinning 金寧|Lieyu 烈嶼|Wuqiu 烏坵',
  lienchiang: 'Nangan 南竿|Beigan 北竿|Juguang 莒光|Dongyin 東引',
};

export const districtMap: Record<string, { en: string; zh: string }[]> = Object.fromEntries(
  Object.entries(districtData).map(([id, str]) => [
    id,
    str.split('|').map((pair) => {
      const idx = pair.lastIndexOf(' ');
      return { en: pair.slice(0, idx), zh: pair.slice(idx + 1) };
    }),
  ])
);

export type RuleProfile = {
  title: string;
  notes: { heading: string; body: string }[];
};

export const ruleProfiles: Record<'all' | CityProfile, RuleProfile> = {
  all: {
    title: 'Nationwide rules',
    notes: [
      { heading: 'Follow the trucks', body: 'Yellow-painted truck takes paid General Trash; the white truck behind it takes clean recyclables free. Kitchen waste goes in the attached bucket.' },
      { heading: 'Sort into four streams', body: 'General Trash, Kitchen Waste (pig feed vs. compost), Bulky Waste (appointment), and Recyclables. When unsure, General Trash keeps the recycling bag clean.' },
      { heading: 'Convenience stores take small items', body: '7-Eleven, FamilyMart and PX Mart accept dry batteries, phones, and small electronics — often with store credit.' },
    ],
  },
  taipei: {
    title: 'Taipei City rules',
    notes: [
      { heading: 'Official blue per-bag bags (專用垃圾袋)', body: 'General Trash is only collected in official blue Taipei bags — white-text printed, sold in fixed sizes at convenience stores and supermarkets. Recyclables ride free.' },
      { heading: 'Flat Mon/Fri · 3D Tue/Thu/Sat', body: 'Flat recycling days (平面式) take flattened paper, cardboard, and plastic bags. 3D days (立體式) take bottles, cans, and rigid containers. Confirm the exact days with your district (里) office.' },
      { heading: 'Hard bones are General Trash', body: 'Pork bones, crab and oyster shells go to General Trash in Taipei — not the kitchen waste bucket.' },
    ],
  },
  newtaipei: {
    title: 'New Taipei City rules',
    notes: [
      { heading: 'Official pink per-bag bags (專用垃圾袋)', body: 'Same fee-per-bag system as Taipei, but New Taipei\u2019s bags are pink-violet branded. General Trash goes only in these.' },
      { heading: 'Seven recycling categories', body: 'The city asks households to separate seven streams: containers (bottles/cans), paper containers, waste paper, old clothing, kitchen waste, bulky items, and General Trash.' },
      { heading: 'Hard bones and shells', body: 'Large bones, crab and oyster shells are General Trash — they jam the compost and pig-feed equipment.' },
    ],
  },
  taichung: {
    title: 'Taichung rules',
    notes: [
      { heading: 'Regular plastic bags are fine', body: 'Taichung does not charge per bag — standard household bags are accepted for General Trash. Use translucent bags where possible so crews can check contents.' },
      { heading: 'Food waste separation', body: 'Split kitchen waste into pig feed (養豬廚餘, cooked leftovers) and compost (堆肥廚餘, peels and husks). No liquids, no plastic bags in either bucket.' },
      { heading: 'Local truck routes', body: 'Recycling trucks follow published district routes — search your district name plus 垃圾車 時間表, or ask your building manager for the nearest stop.' },
    ],
  },
  standard: {
    title: 'Local rules',
    notes: [
      { heading: 'Regular plastic bags are fine', body: 'This city does not charge per bag — standard household bags are accepted for General Trash. Recyclables and kitchen waste go free to the truck.' },
      { heading: 'Food waste separation', body: 'Split kitchen waste into pig feed (養豬廚餘, cooked leftovers) and compost (堆肥廚餘, peels and husks). No liquids, no plastic bags in either bucket.' },
      { heading: 'Follow the local truck', body: 'Routes and times vary by district — search your district name plus 垃圾車 時間表, or ask a neighbor for the exact stop. Convenience stores accept batteries, phones, and small electronics.' },
    ],
  },
};

export function ruleProfileFor(selection: Selection | null): RuleProfile {
  if (!selection) return ruleProfiles.all;
  const city = cityList.find((c) => c.id === selection.cityId);
  return ruleProfiles[city?.profile ?? 'all'];
}
