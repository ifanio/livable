const locations = [
    { province: '安徽', city: '淮南市', lat: 32.63, lng: 116.98 },
    { province: '福建', city: '宁德市', lat: 26.66, lng: 119.53 },
    { province: '甘肃', city: '张掖市', lat: 38.93, lng: 100.45 },
    { province: '甘肃', city: '白银市', lat: 36.55, lng: 104.13 },
    { province: '广东', city: '云浮市', lat: 22.93, lng: 112.04 },
    { province: '广东', city: '广州市', lat: 23.13, lng: 113.26 },
    { province: '广东', city: '惠州市', lat: 23.10, lng: 114.42 },
    { province: '广东', city: '江门市', lat: 22.59, lng: 113.07 },
    { province: '广东', city: '清远市', lat: 23.69, lng: 113.02 },
    { province: '广东', city: '肇庆市', lat: 23.05, lng: 112.46 },
    { province: '广东', city: '阳江市', lat: 21.86, lng: 111.98 },
    { province: '广西', city: '来宾市', lat: 23.74, lng: 109.23 },
    { province: '广西', city: '百色市', lat: 23.90, lng: 106.62 },
    { province: '广西', city: '北海市', lat: 21.48, lng: 109.12 },
    { province: '广西', city: '防城港市', lat: 21.72, lng: 108.35 },
    { province: '广西', city: '钦州市', lat: 21.98, lng: 108.63 },
    { province: '贵州', city: '六盘水市', lat: 26.59, lng: 104.83 },
    { province: '河南', city: '洛阳市', lat: 34.66, lng: 112.44 },
    { province: '河南', city: '鹤壁市', lat: 35.75, lng: 114.30 },
    { province: '黑龙江', city: '七台河市', lat: 45.77, lng: 130.99 },
    { province: '黑龙江', city: '伊春市', lat: 47.73, lng: 128.91 },
    { province: '黑龙江', city: '佳木斯市', lat: 46.81, lng: 130.36 },
    { province: '黑龙江', city: '双鸭山市', lat: 46.65, lng: 131.16 },
    { province: '黑龙江', city: '绥化市', lat: 46.64, lng: 126.98 },
    { province: '黑龙江', city: '鹤岗市', lat: 47.33, lng: 130.30 },
    { province: '黑龙江', city: '黑河市', lat: 50.25, lng: 127.50 },
    { province: '湖北', city: '十堰市', lat: 32.63, lng: 110.78 },
    { province: '湖北', city: '宜昌市', lat: 30.69, lng: 111.29 },
    { province: '湖北', city: '荆门市', lat: 31.04, lng: 112.19 },
    { province: '湖南', city: '岳阳市', lat: 29.36, lng: 113.13 },
    { province: '湖南', city: '郴州市', lat: 25.77, lng: 113.03 },
    { province: '湖南', city: '怀化市', lat: 27.55, lng: 109.98 },
    { province: '湖南', city: '湘西土家族苗族自治州', lat: 28.31, lng: 109.72 },
    { province: '吉林', city: '松原市', lat: 45.12, lng: 124.82 },
    { province: '吉林', city: '白城市', lat: 45.62, lng: 122.82 },
    { province: '吉林', city: '白山市', lat: 41.94, lng: 126.42 },
    { province: '吉林', city: '辽源市', lat: 42.90, lng: 125.14 },
    { province: '江苏', city: '南通市', lat: 31.98, lng: 120.89 },
    { province: '江西', city: '景德镇市', lat: 29.30, lng: 117.19 },
    { province: '江西', city: '九江市', lat: 29.71, lng: 115.99 },
    { province: '江西', city: '宜春市', lat: 27.81, lng: 114.40 },
    { province: '辽宁', city: '抚顺市', lat: 41.87, lng: 123.95 },
    { province: '辽宁', city: '铁岭市', lat: 42.29, lng: 123.84 },
    { province: '辽宁', city: '阜新市', lat: 42.01, lng: 121.66 },
    { province: '内蒙古', city: '乌兰察布市', lat: 41.03, lng: 113.12 },
    { province: '内蒙古', city: '乌海市', lat: 39.67, lng: 106.81 },
    { province: '宁夏', city: '石嘴山市', lat: 39.03, lng: 106.37 },
    { province: '山东', city: '威海市', lat: 37.51, lng: 122.12 },
    { province: '山东', city: '烟台市', lat: 37.46, lng: 121.45 },
    { province: '山西', city: '大同市', lat: 40.08, lng: 113.29 },
    { province: '山西', city: '朔州市', lat: 39.33, lng: 112.43 },
    { province: '山西', city: '长治市', lat: 36.20, lng: 113.11 },
    { province: '山西', city: '阳泉市', lat: 37.86, lng: 113.57 },
    { province: '陕西', city: '咸阳市', lat: 34.34, lng: 108.71 },
    { province: '陕西', city: '宝鸡市', lat: 34.36, lng: 107.24 },
    { province: '陕西', city: '渭南市', lat: 34.49, lng: 109.50 },
    { province: '陕西', city: '铜川市', lat: 34.89, lng: 109.07 },
    { province: '四川', city: '乐山市', lat: 29.55, lng: 103.77 },
    { province: '四川', city: '攀枝花市', lat: 26.58, lng: 101.72 },
    { province: '重庆', city: '重庆市', lat: 29.43, lng: 106.91 },
    { province: '云南', city: '红河哈尼族彝族自治州', lat: 23.37, lng: 103.38 },
    { province: '云南', city: '玉溪市', lat: 24.35, lng: 102.54 }
];

const propertyData = [
    { id: 1, province: '安徽', city: '淮南市', district: '潘集区', community: '潘集老城区', name: '白云新村', price: '3-15万元/套', unitPrice: '600-2200元/㎡', rentPrice: '300-500元/月', type: '住宅' },
    { id: 2, province: '安徽', city: '淮南市', district: '潘集区', community: '潘集老城区', name: '白云小区', price: '3-16万元/套', unitPrice: '650-2300元/㎡', rentPrice: '300-550元/月', type: '住宅' },
    { id: 3, province: '安徽', city: '淮南市', district: '潘集区', community: '潘集老城区', name: '金桥小区', price: '4-18万元/套', unitPrice: '700-2400元/㎡', rentPrice: '350-600元/月', type: '住宅' },
    { id: 4, province: '安徽', city: '淮南市', district: '潘集区', community: '潘集老城区', name: '菊苑小区', price: '4-17万元/套', unitPrice: '680-2350元/㎡', rentPrice: '320-580元/月', type: '住宅' },
    { id: 5, province: '安徽', city: '淮南市', district: '潘集区', community: '潘集老城区', name: '新袁庄小区', price: '3-16万元/套', unitPrice: '620-2250元/㎡', rentPrice: '300-520元/月', type: '住宅' },
    { id: 6, province: '安徽', city: '淮南市', district: '潘集区', community: '潘集老城区', name: '彩虹小区', price: '4-18万元/套', unitPrice: '660-2400元/㎡', rentPrice: '330-560元/月', type: '住宅' },
    { id: 7, province: '福建', city: '宁德市', district: '霞浦县', community: '龙首路', name: '宝清新村', price: '5-20万元/套', unitPrice: '1167-2200元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 8, province: '福建', city: '宁德市', district: '霞浦县', community: '龙首路', name: '樱花山庄', price: '8-25万元/套', unitPrice: '2000-2500元/㎡', rentPrice: '350-700元/月', type: '住宅' },
    { id: 9, province: '甘肃', city: '张掖市', district: '甘州区', community: '甘州城区', name: '甘州小区', price: '8-25万元/套', unitPrice: '2000-3500元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 10, province: '甘肃', city: '白银市', district: '白银区', community: '白银城区', name: '盛武家园', price: '10-30万元/套', unitPrice: '2700-3500元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 11, province: '甘肃', city: '白银市', district: '白银区', community: '白银城区', name: '银馨家园', price: '12-35万元/套', unitPrice: '2800-3800元/㎡', rentPrice: '320-650元/月', type: '住宅' },
    { id: 12, province: '广东', city: '云浮市', district: '罗定市', community: '同富商业中心', name: '雅达小区', price: '10-28万元/套', unitPrice: '1241-3470元/㎡', rentPrice: '300-750元/月', type: '住宅' },
    { id: 13, province: '广东', city: '广州市', district: '从化区', community: '太平镇', name: '幸福园', price: '35-50万元/套', unitPrice: '3769-5000元/㎡', rentPrice: '450-800元/月', type: '住宅' },
    { id: 14, province: '广东', city: '惠州市', district: '大亚湾区', community: '霞涌', name: '泡泡海家园', price: '16-33万元/套', unitPrice: '4292-5000元/㎡', rentPrice: '400-900元/月', type: '住宅' },
    { id: 15, province: '广东', city: '惠州市', district: '大亚湾区', community: '澳头', name: '沙田花园', price: '29-44万元/套', unitPrice: '3300-5000元/㎡', rentPrice: '500-1000元/月', type: '住宅' },
    { id: 16, province: '广东', city: '惠州市', district: '大亚湾区', community: '黄金海岸', name: '听涛雅苑', price: '15-32万元/套', unitPrice: '3000-4500元/㎡', rentPrice: '350-800元/月', type: '住宅' },
    { id: 17, province: '广东', city: '江门市', district: '恩平市', community: '良西镇', name: '恒大泉都', price: '15-40万元/套', unitPrice: '3056-4500元/㎡', rentPrice: '600-900元/月', type: '住宅,别墅' },
    { id: 18, province: '广东', city: '江门市', district: '鹤山市', community: '沙坪街道', name: '兴业苑', price: '15-35万元/套', unitPrice: '1813-3500元/㎡', rentPrice: '350-700元/月', type: '住宅' },
    { id: 19, province: '广东', city: '清远市', district: '佛冈县', community: '佛冈城区', name: '振兴中路自建房', price: '25-50万元/套', unitPrice: '2650-5000元/㎡', rentPrice: '400-800元/月', type: '住宅' },
    { id: 20, province: '广东', city: '清远市', district: '清城区', community: '广清高速', name: '清远恒大银湖城', price: '43-55万元/套', unitPrice: '3406-5000元/㎡', rentPrice: '1000-1100元/月', type: '住宅' },
    { id: 21, province: '广东', city: '肇庆市', district: '四会市', community: '大旺大道', name: '保利爱乐小镇', price: '27-39万元/套', unitPrice: '2693-4500元/㎡', rentPrice: '500-1000元/月', type: '住宅' },
    { id: 22, province: '广东', city: '肇庆市', district: '高要区', community: '回龙镇', name: '恒大世纪梦幻城', price: '4.8-50万元/套', unitPrice: '1920-3000元/㎡', rentPrice: '350-800元/月', type: '住宅,别墅' },
    { id: 23, province: '广东', city: '阳江市', district: '江城区', community: '海陵岛十里银滩', name: '恒大御景湾', price: '18-30万元/套', unitPrice: '3000-3500元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 24, province: '广东', city: '阳江市', district: '江城区', community: '海陵岛十里银滩', name: '阳光水恋', price: '23-35万元/套', unitPrice: '2857-3800元/㎡', rentPrice: '500-800元/月', type: '住宅' },
    { id: 25, province: '广东', city: '阳江市', district: '江城区', community: '海陵岛', name: '敏捷黄金海岸', price: '20-40万元/套', unitPrice: '3000-4000元/㎡', rentPrice: '300-800元/月', type: '住宅' },
    { id: 26, province: '广西', city: '来宾市', district: '兴宾区', community: '兴宾城区', name: '裕达金碧天誉', price: '20-45万元/套', unitPrice: '2250-4000元/㎡', rentPrice: '350-700元/月', type: '住宅' },
    { id: 27, province: '广西', city: '百色市', district: '右江区', community: '右江城区', name: '右江小区', price: '15-45万元/套', unitPrice: '2500-4500元/㎡', rentPrice: '350-750元/月', type: '住宅' },
    { id: 28, province: '广西', city: '北海市', district: '银海区', community: '银滩', name: '银滩花园', price: '25-55万元/套', unitPrice: '4000-6000元/㎡', rentPrice: '400-900元/月', type: '住宅' },
    { id: 29, province: '广西', city: '防城港市', district: '港口区', community: '桃花湾广场', name: '碧桂园滨海城', price: '20-45万元/套', unitPrice: '3500-5000元/㎡', rentPrice: '500-1400元/月', type: '住宅' },
    { id: 30, province: '广西', city: '防城港市', district: '港口区', community: '桃花湾广场', name: '碧海蓝湾城', price: '18-40万元/套', unitPrice: '3200-4800元/㎡', rentPrice: '400-900元/月', type: '住宅' },
    { id: 31, province: '广西', city: '防城港市', district: '港口区', community: '桃花湾广场', name: '桂海东盟商贸中心', price: '15-35万元/套', unitPrice: '3000-4500元/㎡', rentPrice: '350-800元/月', type: '住宅' },
    { id: 32, province: '广西', city: '防城港市', district: '防城区', community: '防城城区', name: '耀华高铁3号', price: '18-38万元/套', unitPrice: '3000-4600元/㎡', rentPrice: '400-850元/月', type: '住宅' },
    { id: 33, province: '广西', city: '防城港市', district: '防城区', community: '防城城区', name: '卓富国际城', price: '15-35万元/套', unitPrice: '2800-4300元/㎡', rentPrice: '350-600元/月', type: '住宅' },
    { id: 34, province: '广西', city: '钦州市', district: '钦南区', community: '钦州港', name: '钦州港小区', price: '20-48万元/套', unitPrice: '3500-5500元/㎡', rentPrice: '400-850元/月', type: '住宅' },
    { id: 35, province: '贵州', city: '六盘水市', district: '钟山区', community: '水钢三块田', name: '水钢三块田搬迁街', price: '3-20万元/套', unitPrice: '1700-3000元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 36, province: '贵州', city: '六盘水市', district: '钟山区', community: '马戛村', name: '马戛村一组自建房', price: '4-25万元/套', unitPrice: '1700-3500元/㎡', rentPrice: '300-650元/月', type: '住宅' },
    { id: 37, province: '河南', city: '洛阳市', district: '栾川县', community: '兴华中路', name: '老君山林场职工住宅区', price: '15-37万元/套', unitPrice: '2200-3716元/㎡', rentPrice: '350-700元/月', type: '住宅' },
    { id: 38, province: '河南', city: '洛阳市', district: '栾川县', community: '兴华中路', name: '梅苑小区', price: '12-34万元/套', unitPrice: '2250-3000元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 39, province: '河南', city: '洛阳市', district: '栾川县', community: '兴华中路', name: '君山花园', price: '13-35万元/套', unitPrice: '2350-3200元/㎡', rentPrice: '320-650元/月', type: '住宅' },
    { id: 40, province: '河南', city: '洛阳市', district: '栾川县', community: '三川镇', name: '三川镇搬迁扶贫(东区)', price: '10-30万元/套', unitPrice: '2000-2500元/㎡', rentPrice: '300-550元/月', type: '住宅' },
    { id: 41, province: '河南', city: '鹤壁市', district: '山城区', community: '山城城区', name: '南海公馆', price: '3-12万元/套', unitPrice: '238-2000元/㎡', rentPrice: '300-500元/月', type: '住宅' },
    { id: 42, province: '河南', city: '鹤壁市', district: '山城区', community: '山城城区', name: '标准件家属院', price: '3-10万元/套', unitPrice: '424-1800元/㎡', rentPrice: '300-450元/月', type: '住宅' },
    { id: 43, province: '河南', city: '鹤壁市', district: '山城区', community: '山城城区', name: '轻化公司家属院', price: '3-11万元/套', unitPrice: '560-2200元/㎡', rentPrice: '300-500元/月', type: '住宅' },
    { id: 44, province: '河南', city: '鹤壁市', district: '山城区', community: '山城城区', name: '财贸小区', price: '3-13万元/套', unitPrice: '578-2500元/㎡', rentPrice: '300-550元/月', type: '住宅' },
    { id: 45, province: '黑龙江', city: '七台河市', district: '桃山区', community: '桃山城区', name: '桃山小区', price: '8-25万元/套', unitPrice: '1500-3500元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 46, province: '黑龙江', city: '伊春市', district: '伊美区', community: '伊美城区', name: '幸福小区', price: '6-20万元/套', unitPrice: '1200-3200元/㎡', rentPrice: '250-550元/月', type: '住宅' },
    { id: 47, province: '黑龙江', city: '伊春市', district: '伊美区', community: '伊美城区', name: '红旗小区', price: '7-22万元/套', unitPrice: '1300-3300元/㎡', rentPrice: '280-600元/月', type: '住宅' },
    { id: 48, province: '黑龙江', city: '佳木斯市', district: '向阳区', community: '向阳城区', name: '佳木斯小区', price: '10-30万元/套', unitPrice: '1800-3500元/㎡', rentPrice: '300-650元/月', type: '住宅' },
    { id: 49, province: '黑龙江', city: '双鸭山市', district: '集贤县', community: '集贤城区', name: '粮库住宅楼', price: '8-25万元/套', unitPrice: '1500-2500元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 50, province: '黑龙江', city: '绥化市', district: '北林区', community: '北林城区', name: '绥化小区', price: '10-30万元/套', unitPrice: '1800-3800元/㎡', rentPrice: '300-650元/月', type: '住宅' },
    { id: 51, province: '黑龙江', city: '鹤岗市', district: '向阳区', community: '向阳城区', name: '龙兴小区', price: '2-15万元/套', unitPrice: '500-1500元/㎡', rentPrice: '200-500元/月', type: '住宅' },
    { id: 52, province: '黑龙江', city: '鹤岗市', district: '向阳区', community: '向阳城区', name: '麓林商贸中心综合楼', price: '2-18万元/套', unitPrice: '550-1800元/㎡', rentPrice: '250-550元/月', type: '住宅' },
    { id: 53, province: '黑龙江', city: '鹤岗市', district: '工农区', community: '工农城区', name: '岭北小区', price: '2-12万元/套', unitPrice: '480-1500元/㎡', rentPrice: '200-480元/月', type: '住宅' },
    { id: 54, province: '黑龙江', city: '黑河市', district: '爱辉区', community: '爱辉城区', name: '黑河小区', price: '12-35万元/套', unitPrice: '2000-4000元/㎡', rentPrice: '350-700元/月', type: '住宅' },
    { id: 55, province: '湖北', city: '十堰市', district: '丹江口市', community: '浪河镇', name: '浪河小区', price: '10-35万元/套', unitPrice: '1500-4000元/㎡', rentPrice: '300-700元/月', type: '住宅' },
    { id: 56, province: '湖北', city: '宜昌市', district: '西陵区', community: '西陵城区', name: '西陵小区', price: '30-60万元/套', unitPrice: '4500-6500元/㎡', rentPrice: '500-1000元/月', type: '住宅' },
    { id: 57, province: '湖北', city: '荆门市', district: '掇刀区', community: '掇刀城区', name: '掇刀小区', price: '20-45万元/套', unitPrice: '3000-5000元/㎡', rentPrice: '400-800元/月', type: '住宅' },
    { id: 58, province: '湖北', city: '荆门市', district: '东宝区', community: '东宝城区', name: '东宝小区', price: '18-42万元/套', unitPrice: '2800-4800元/㎡', rentPrice: '380-780元/月', type: '住宅' },
    { id: 59, province: '湖南', city: '岳阳市', district: '岳阳楼区', community: '岳阳楼区', name: '岳阳小区', price: '30-55万元/套', unitPrice: '4500-6000元/㎡', rentPrice: '450-900元/月', type: '住宅' },
    { id: 60, province: '湖南', city: '郴州市', district: '北湖区', community: '北湖城区', name: '北湖小区', price: '28-53万元/套', unitPrice: '4300-5800元/㎡', rentPrice: '430-880元/月', type: '住宅' },
    { id: 61, province: '湖南', city: '怀化市', district: '鹤城区', community: '鹤城城区', name: '鹤城小区', price: '25-50万元/套', unitPrice: '4000-5500元/㎡', rentPrice: '400-850元/月', type: '住宅' },
    { id: 62, province: '湖南', city: '湘西土家族苗族自治州', district: '吉首市', community: '吉首城区', name: '吉首小区', price: '20-45万元/套', unitPrice: '3500-5000元/㎡', rentPrice: '350-800元/月', type: '住宅' },
    { id: 63, province: '吉林', city: '松原市', district: '宁江区', community: '宁江城区', name: '宁江小区', price: '13-33万元/套', unitPrice: '2900-4700元/㎡', rentPrice: '330-690元/月', type: '住宅' },
    { id: 64, province: '吉林', city: '白城市', district: '洮北区', community: '洮北城区', name: '洮北小区', price: '14-35万元/套', unitPrice: '3000-4800元/㎡', rentPrice: '350-700元/月', type: '住宅' },
    { id: 65, province: '吉林', city: '白山市', district: '浑江区', community: '浑江城区', name: '浑江小区', price: '12-32万元/套', unitPrice: '2800-4600元/㎡', rentPrice: '320-680元/月', type: '住宅' },
    { id: 66, province: '吉林', city: '辽源市', district: '龙山区', community: '龙山城区', name: '龙山小区', price: '15-35万元/套', unitPrice: '3000-4800元/㎡', rentPrice: '350-700元/月', type: '住宅' },
    { id: 67, province: '江苏', city: '南通市', district: '启东市', community: '圆陀角', name: '恒大威尼斯', price: '20-50万元/套', unitPrice: '3000-5000元/㎡', rentPrice: '400-900元/月', type: '住宅' },
    { id: 68, province: '江西', city: '景德镇市', district: '珠山区', community: '珠山城区', name: '珠山小区', price: '28-55万元/套', unitPrice: '4200-6000元/㎡', rentPrice: '420-850元/月', type: '住宅' },
    { id: 69, province: '江西', city: '九江市', district: '浔阳区', community: '浔阳城区', name: '浔阳小区', price: '32-60万元/套', unitPrice: '4800-6800元/㎡', rentPrice: '480-950元/月', type: '住宅' },
    { id: 70, province: '江西', city: '宜春市', district: '袁州区', community: '袁州城区', name: '袁州小区', price: '29-58万元/套', unitPrice: '4400-6500元/㎡', rentPrice: '440-900元/月', type: '住宅' },
    { id: 71, province: '辽宁', city: '抚顺市', district: '东洲区', community: '东洲城区', name: '东洲小区', price: '10-30万元/套', unitPrice: '2900-4200元/㎡', rentPrice: '400-800元/月', type: '住宅' },
    { id: 72, province: '辽宁', city: '抚顺市', district: '新宾满族自治县', community: '新宾城区', name: '新宾小区', price: '8-25万元/套', unitPrice: '2800-4000元/㎡', rentPrice: '350-700元/月', type: '住宅' },
    { id: 73, province: '辽宁', city: '铁岭市', district: '银州区', community: '银州城区', name: '银州小区', price: '8-25万元/套', unitPrice: '2000-3500元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 74, province: '辽宁', city: '阜新市', district: '海州区', community: '海州城区', name: '阳光小区', price: '2-10万元/套', unitPrice: '400-1500元/㎡', rentPrice: '300-500元/月', type: '住宅' },
    { id: 75, province: '辽宁', city: '阜新市', district: '海州区', community: '海州城区', name: '局北小区', price: '2-12万元/套', unitPrice: '400-1800元/㎡', rentPrice: '300-450元/月', type: '住宅' },
    { id: 76, province: '内蒙古', city: '乌兰察布市', district: '集宁区', community: '集宁城区', name: '集宁小区', price: '18-42万元/套', unitPrice: '3200-5200元/㎡', rentPrice: '380-820元/月', type: '住宅' },
    { id: 77, province: '内蒙古', city: '乌海市', district: '海勃湾区', community: '海勃湾城区', name: '海勃湾小区', price: '20-45万元/套', unitPrice: '3500-5500元/㎡', rentPrice: '400-850元/月', type: '住宅' },
    { id: 78, province: '宁夏', city: '石嘴山市', district: '大武口区', community: '锦林花园', name: '锦林花园一区', price: '5-20万元/套', unitPrice: '1000-3000元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 79, province: '宁夏', city: '石嘴山市', district: '大武口区', community: '电厂小区', name: '电厂小区', price: '6-22万元/套', unitPrice: '1100-3200元/㎡', rentPrice: '300-650元/月', type: '住宅' },
    { id: 80, province: '山东', city: '威海市', district: '乳山市', community: '银滩', name: '假日海景海之缘花苑', price: '5-30万元/套', unitPrice: '1000-4950元/㎡', rentPrice: '300-800元/月', type: '住宅,别墅' },
    { id: 81, province: '山东', city: '威海市', district: '乳山市', community: '银滩', name: '海林花园C1区', price: '5-20万元/套', unitPrice: '992-1555元/㎡', rentPrice: '250-600元/月', type: '住宅' },
    { id: 82, province: '山东', city: '威海市', district: '乳山市', community: '银滩', name: '万鑫海梦苑', price: '5-20万元/套', unitPrice: '1350-3099元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 83, province: '山东', city: '威海市', district: '文登区', community: '老城区', name: '金岭山庄', price: '8-30万元/套', unitPrice: '1000-4919元/㎡', rentPrice: '350-900元/月', type: '住宅' },
    { id: 84, province: '山东', city: '威海市', district: '荣成市', community: '石岛', name: '碧海鹏城', price: '63.8-80万元/套', unitPrice: '5000-6700元/㎡', rentPrice: '500-900元/月', type: '住宅' },
    { id: 85, province: '山东', city: '烟台市', district: '海阳市', community: '新城区', name: '海阳新城区', price: '5-25万元/套', unitPrice: '1000-3500元/㎡', rentPrice: '300-700元/月', type: '住宅' },
    { id: 86, province: '山东', city: '烟台市', district: '海阳市', community: '城区', name: '金色江南', price: '8-25万元/套', unitPrice: '2275-3662元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 87, province: '山东', city: '烟台市', district: '海阳市', community: '海滨', name: '碧桂园十里金滩', price: '14.8-35.8万元/套', unitPrice: '3000-4500元/㎡', rentPrice: '350-700元/月', type: '住宅' },
    { id: 88, province: '山东', city: '烟台市', district: '海阳市', community: '城区', name: '海通蓝郡', price: '35.8-50万元/套', unitPrice: '3100-4500元/㎡', rentPrice: '400-750元/月', type: '住宅' },
    { id: 89, province: '山西', city: '大同市', district: '平城区', community: '平城城区', name: '平城小区', price: '25-50万元/套', unitPrice: '4000-6000元/㎡', rentPrice: '450-900元/月', type: '住宅' },
    { id: 90, province: '山西', city: '朔州市', district: '朔城区', community: '朔城城区', name: '朔城小区', price: '15-40万元/套', unitPrice: '3000-5000元/㎡', rentPrice: '350-800元/月', type: '住宅' },
    { id: 91, province: '山西', city: '长治市', district: '潞州区', community: '潞州城区', name: '潞州小区', price: '28-55万元/套', unitPrice: '4200-6500元/㎡', rentPrice: '480-950元/月', type: '住宅' },
    { id: 92, province: '山西', city: '阳泉市', district: '城区', community: '阳泉城区', name: '阳泉小区', price: '22-48万元/套', unitPrice: '3800-5800元/㎡', rentPrice: '420-880元/月', type: '住宅' },
    { id: 93, province: '陕西', city: '咸阳市', district: '秦都区', community: '秦都城区', name: '秦都小区', price: '35-60万元/套', unitPrice: '5000-7000元/㎡', rentPrice: '550-1000元/月', type: '住宅' },
    { id: 94, province: '陕西', city: '宝鸡市', district: '渭滨区', community: '渭滨城区', name: '渭滨小区', price: '25-50万元/套', unitPrice: '3800-5800元/㎡', rentPrice: '450-900元/月', type: '住宅' },
    { id: 95, province: '陕西', city: '渭南市', district: '临渭区', community: '临渭城区', name: '临渭小区', price: '30-55万元/套', unitPrice: '4500-6500元/㎡', rentPrice: '500-950元/月', type: '住宅' },
    { id: 96, province: '陕西', city: '铜川市', district: '王益区', community: '王益城区', name: '王益小区', price: '10-30万元/套', unitPrice: '2000-4000元/㎡', rentPrice: '300-600元/月', type: '住宅' },
    { id: 97, province: '四川', city: '乐山市', district: '峨眉山市', community: '峨眉城区', name: '峨眉山小区', price: '20-50万元/套', unitPrice: '3000-6500元/㎡', rentPrice: '400-900元/月', type: '住宅' },
    { id: 98, province: '四川', city: '攀枝花市', district: '东区', community: '攀钢职工楼', name: '炼钢厂职工楼', price: '4-30万元/套', unitPrice: '1000-5000元/㎡', rentPrice: '300-800元/月', type: '住宅' },
    { id: 99, province: '四川', city: '攀枝花市', district: '西区', community: '西区城区', name: '攀钢家属区', price: '8-25万元/套', unitPrice: '2400-3200元/㎡', rentPrice: '300-700元/月', type: '住宅' },
    { id: 100, province: '重庆', city: '重庆市', district: '涪陵区', community: '涪陵城区', name: '恒大山水城', price: '25-55万元/套', unitPrice: '4000-6500元/㎡', rentPrice: '400-900元/月', type: '住宅' },
    { id: 101, province: '重庆', city: '重庆市', district: '涪陵区', community: '涪陵城区', name: '澳海御江苑', price: '20-50万元/套', unitPrice: '3800-6000元/㎡', rentPrice: '380-850元/月', type: '住宅' },
    { id: 102, province: '重庆', city: '重庆市', district: '永川区', community: '永川城区', name: '汇悦悦庭', price: '23-48万元/套', unitPrice: '3600-5800元/㎡', rentPrice: '360-820元/月', type: '住宅' },
    { id: 103, province: '重庆', city: '重庆市', district: '江津区', community: '滨江新城', name: '江津鲁能领秀城一街区', price: '28-50万元/套', unitPrice: '4000-6000元/㎡', rentPrice: '400-850元/月', type: '住宅' },
    { id: 104, province: '云南', city: '红河哈尼族彝族自治州', district: '个旧市', community: '老城区', name: '个旧老城区', price: '5-30万元/套', unitPrice: '1000-3631元/㎡', rentPrice: '300-700元/月', type: '住宅' },
    { id: 105, province: '云南', city: '红河哈尼族彝族自治州', district: '弥勒市', community: '弥勒大道', name: '巨人中央华府', price: '25-60万元/套', unitPrice: '5200-8769元/㎡', rentPrice: '400-800元/月', type: '住宅' },
    { id: 106, province: '云南', city: '红河哈尼族彝族自治州', district: '蒙自市', community: '文澜镇', name: '南湖花园', price: '20-50万元/套', unitPrice: '3500-5500元/㎡', rentPrice: '350-800元/月', type: '住宅' },
    { id: 107, province: '云南', city: '红河哈尼族彝族自治州', district: '建水县', community: '建水城区', name: '建水小区', price: '20-55万元/套', unitPrice: '3500-6000元/㎡', rentPrice: '350-800元/月', type: '住宅' },
    { id: 108, province: '云南', city: '玉溪市', district: '元江哈尼族彝族傣族自治县', community: '元江城区', name: '民生小区', price: '18-45万元/套', unitPrice: '3000-5000元/㎡', rentPrice: '300-850元/月', type: '住宅' },
    { id: 109, province: '云南', city: '玉溪市', district: '元江哈尼族彝族傣族自治县', community: '元江城区', name: '高桥御景', price: '22-50万元/套', unitPrice: '3500-5500元/㎡', rentPrice: '400-2500元/月', type: '住宅,别墅' },
    { id: 110, province: '云南', city: '玉溪市', district: '元江哈尼族彝族傣族自治县', community: '元江城区', name: '惠隆佳园', price: '20-48万元/套', unitPrice: '3200-5200元/㎡', rentPrice: '380-1500元/月', type: '住宅' }
];

let map = null;
let markers = [];
let currentView = 'table';

function wgs84ToGcj02(lng, lat) {
    const a = 6378245.0;
    const ee = 0.00669342162296594323;
    let dLat = transformLat(lng - 105.0, lat - 35.0);
    let dLng = transformLng(lng - 105.0, lat - 35.0);
    const radLat = lat / 180.0 * Math.PI;
    let magic = Math.sin(radLat);
    magic = 1 - ee * magic * magic;
    const sqrtMagic = Math.sqrt(magic);
    dLat = (dLat * 180.0) / ((a * (1 - ee)) / (magic * sqrtMagic) * Math.PI);
    dLng = (dLng * 180.0) / (a / sqrtMagic * Math.cos(radLat) * Math.PI);
    const mgLat = lat + dLat;
    const mgLng = lng + dLng;
    return [mgLng, mgLat];
}

function transformLat(lng, lat) {
    let ret = -100.0 + 2.0 * lng + 3.0 * lat + 0.2 * lat * lat + 0.1 * lng * lat + 0.2 * Math.sqrt(Math.abs(lng));
    ret += (20.0 * Math.sin(6.0 * lng * Math.PI) + 20.0 * Math.sin(2.0 * lng * Math.PI)) * 2.0 / 3.0;
    ret += (20.0 * Math.sin(lat * Math.PI) + 40.0 * Math.sin(lat / 3.0 * Math.PI)) * 2.0 / 3.0;
    ret += (160.0 * Math.sin(lat / 12.0 * Math.PI) + 320 * Math.sin(lat * Math.PI / 30.0)) * 2.0 / 3.0;
    return ret;
}

function transformLng(lng, lat) {
    let ret = 300.0 + lng + 2.0 * lat + 0.1 * lng * lng + 0.1 * lng * lat + 0.1 * Math.sqrt(Math.abs(lng));
    ret += (20.0 * Math.sin(6.0 * lng * Math.PI) + 20.0 * Math.sin(2.0 * lng * Math.PI)) * 2.0 / 3.0;
    ret += (20.0 * Math.sin(lng * Math.PI) + 40.0 * Math.sin(lng / 3.0 * Math.PI)) * 2.0 / 3.0;
    ret += (150.0 * Math.sin(lng / 12.0 * Math.PI) + 300.0 * Math.sin(lng / 30.0 * Math.PI)) * 2.0 / 3.0;
    return ret;
}

function switchView(view) {
    currentView = view;
    const tableView = document.getElementById('table-view');
    const mapContainer = document.getElementById('map-container');
    const buttons = document.querySelectorAll('.view-btn');
    
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    if (view === 'table') {
        tableView.classList.remove('hidden');
        mapContainer.classList.add('hidden');
    } else {
        tableView.classList.add('hidden');
        mapContainer.classList.remove('hidden');
        if (!map) {
            initMap();
        } else {
            map.invalidateSize();
        }
    }
}

function initMap() {
    const [centerLng, centerLat] = wgs84ToGcj02(104.1954, 35.8617);
    map = L.map('map').setView([centerLat, centerLng], 4);
    
    L.tileLayer('https://webrd0{s}.is.autonavi.com/appmaptile?lang=zh_cn&size=1&scale=1&style=8&x={x}&y={y}&z={z}', {
        subdomains: ['1', '2', '3', '4'],
        attribution: '© 高德地图'
    }).addTo(map);
    
    addMarkers();
}

function addMarkers() {
    const cityMarkers = {};
    
    propertyData.forEach(property => {
        const location = locations.find(loc => loc.province === property.province && loc.city === property.city);
        if (location) {
            const key = `${property.province}-${property.city}`;
            if (!cityMarkers[key]) {
                cityMarkers[key] = {
                    location: location,
                    properties: []
                };
            }
            cityMarkers[key].properties.push(property);
        }
    });
    
    Object.values(cityMarkers).forEach(cityData => {
        const { location, properties } = cityData;
        const [gcjLng, gcjLat] = wgs84ToGcj02(location.lng, location.lat);
        const marker = L.marker([gcjLat, gcjLng]).addTo(map);
        
        let popupContent = `<div class="popup-title">${location.province} ${location.city}</div>`;
        popupContent += '<div class="popup-info">';
        
        properties.slice(0, 5).forEach(prop => {
            popupContent += `
                <div class="popup-info-item">
                    <strong>${prop.name}</strong><br>
                    📍 ${prop.district} ${prop.community}<br>
                    <span class="popup-price">💰 ${prop.price}</span><br>
                    📊 ${prop.unitPrice}<br>
                    🏠 ${prop.type}
                </div>
            `;
        });
        
        if (properties.length > 5) {
            popupContent += `<div class="popup-info-item">... 还有 ${properties.length - 5} 个小区</div>`;
        }
        
        popupContent += '</div>';
        marker.bindPopup(popupContent);
        markers.push(marker);
    });
}

function mergeTableCells() {
    const table = document.querySelector('table');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));
    
    let i = 0;
    while (i < rows.length) {
        const provinceCell = rows[i].querySelectorAll('td')[1];
        const province = provinceCell.textContent.trim();
        
        let provinceCount = 1;
        let j = i + 1;
        while (j < rows.length) {
            const nextProvinceCell = rows[j].querySelectorAll('td')[1];
            const nextProvince = nextProvinceCell.textContent.trim();
            if (nextProvince === province) {
                provinceCount++;
                nextProvinceCell.style.display = 'none';
                j++;
            } else {
                break;
            }
        }
        
        if (provinceCount > 1) {
            provinceCell.rowSpan = provinceCount;
        }
        
        let k = i;
        while (k < i + provinceCount) {
            const cityCell = rows[k].querySelectorAll('td')[2];
            const city = cityCell.textContent.trim();
            
            let cityCount = 1;
            let l = k + 1;
            while (l < i + provinceCount) {
                const nextCityCell = rows[l].querySelectorAll('td')[2];
                const nextCity = nextCityCell.textContent.trim();
                if (nextCity === city) {
                    cityCount++;
                    nextCityCell.style.display = 'none';
                    l++;
                } else {
                    break;
                }
            }
            
            if (cityCount > 1) {
                cityCell.rowSpan = cityCount;
            }
            
            let m = k;
            while (m < k + cityCount) {
                const districtCell = rows[m].querySelectorAll('td')[3];
                const district = districtCell.textContent.trim();
                
                let districtCount = 1;
                let n = m + 1;
                while (n < k + cityCount) {
                    const nextDistrictCell = rows[n].querySelectorAll('td')[3];
                    const nextDistrict = nextDistrictCell.textContent.trim();
                    if (nextDistrict === district) {
                        districtCount++;
                        nextDistrictCell.style.display = 'none';
                        n++;
                    } else {
                        break;
                    }
                }
                
                if (districtCount > 1) {
                    districtCell.rowSpan = districtCount;
                }
                
                let o = m;
                while (o < m + districtCount) {
                    const communityCell = rows[o].querySelectorAll('td')[4];
                    const community = communityCell.textContent.trim();
                    
                    let communityCount = 1;
                    let p = o + 1;
                    while (p < m + districtCount) {
                        const nextCommunityCell = rows[p].querySelectorAll('td')[4];
                        const nextCommunity = nextCommunityCell.textContent.trim();
                        if (nextCommunity === community) {
                            communityCount++;
                            nextCommunityCell.style.display = 'none';
                            p++;
                        } else {
                            break;
                        }
                    }
                    
                    if (communityCount > 1) {
                        communityCell.rowSpan = communityCount;
                    }
                    
                    o = p;
                }
                
                m = n;
            }
            
            k = l;
        }
        
        i = j;
    }
}

document.addEventListener('DOMContentLoaded', function() {
    mergeTableCells();
});
