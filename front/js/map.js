// Mapbox地图模块
class MapModule {
    constructor() {
        this.map = null;
        this.markers = [];
        this.clusters = null;
        // 城市坐标数据
        // 先检查重复的城市名称
        const cityNames = [];
        const duplicates = [];
        
        // 定义城市坐标数据
        const cityCoords = {
            '北京': [116.4074, 39.9042],
            '上海': [121.4737, 31.2304],
            '广州': [113.2644, 23.1291],
            '深圳': [114.0579, 22.5431],
            '杭州': [120.1551, 30.2741],
            '成都': [104.0668, 30.5728],
            '武汉': [114.3055, 30.5928],
            '西安': [108.9398, 34.3416],
            '南京': [118.7969, 32.0603],
            '苏州': [120.5954, 31.2989],
            '天津': [117.2008, 39.0842],
            '重庆': [106.5516, 29.5630],
            '长沙': [112.9388, 28.2282],
            '郑州': [113.6254, 34.7466],
            '济南': [117.0009, 36.6758],
            '青岛': [120.3826, 36.0671],
            '厦门': [118.0894, 24.4798],
            '福州': [119.3062, 26.0745],
            '沈阳': [123.4328, 41.8057],
            '大连': [121.6147, 38.9140],
            '无锡': [120.3018, 31.5702],
            '宁波': [121.5497, 29.8683],
            '东莞': [113.7539, 23.0418],
            '佛山': [113.1224, 23.0208],
            '合肥': [117.2831, 31.8612],
            '昆明': [102.8329, 24.8801],
            '哈尔滨': [126.5349, 45.8038],
            '长春': [125.3245, 43.8171],
            '石家庄': [114.5149, 38.0428],
            '太原': [112.5489, 37.8573],
            '南昌': [115.8581, 28.6820],
            '贵阳': [106.7135, 26.5783],
            '南宁': [108.3200, 22.8241],
            '兰州': [103.8343, 36.0611],
            '银川': [106.2586, 38.4680],
            '西宁': [101.7782, 36.6172],
            '乌鲁木齐': [87.6168, 43.8256],
            '拉萨': [91.1175, 29.6469],
            '呼和浩特': [111.6708, 40.8183],
            '海口': [110.3312, 20.0319],
            '三亚': [109.5119, 18.2528],
            '珠海': [113.5654, 22.2011],
            '汕头': [116.6963, 23.3626],
            '中山': [113.3722, 22.5200],
            '惠州': [114.4125, 23.0999],
            '江门': [113.0668, 22.5954],
            '肇庆': [112.4719, 23.0514],
            '湛江': [110.3694, 21.2708],
            '茂名': [110.9163, 21.6417],
            '韶关': [113.6024, 24.8025],
            '清远': [113.0339, 23.7062],
            '揭阳': [116.3545, 23.5428],
            '梅州': [116.1059, 24.3006],
            '潮州': [116.6227, 23.6640],
            '阳江': [111.9710, 21.8528],
            '河源': [114.6852, 23.7245],
            '汕尾': [115.3644, 22.7735],
            '云浮': [112.0328, 22.9310],
            '江门': [113.0668, 22.5954],
            '邯郸': [114.5316, 36.6204],
            '保定': [115.4833, 38.8610],
            '唐山': [118.1753, 39.6344],
            '秦皇岛': [119.5975, 39.9495],
            '沧州': [116.8442, 38.3153],
            '廊坊': [116.7008, 39.5392],
            '衡水': [115.7231, 37.7292],
            '邢台': [114.5075, 37.0710],
            '张家口': [114.8740, 40.8256],
            '承德': [117.9348, 40.9723],
            '大同': [113.3077, 40.1222],
            '晋中': [112.7322, 37.6775],
            '长治': [113.1066, 36.1907],
            '运城': [110.9641, 35.0394],
            '临汾': [111.5148, 36.0800],
            '阳泉': [113.5784, 37.8716],
            '朔州': [112.4411, 39.3034],
            '忻州': [112.7322, 38.4127],
            '吕梁': [111.1324, 37.5118],
            '晋城': [112.8427, 35.5090],
            '包头': [109.8348, 40.6615],
            '鄂尔多斯': [109.7882, 39.6083],
            '呼伦贝尔': [119.7714, 49.2148],
            '巴彦淖尔': [107.3823, 40.7528],
            '赤峰': [118.9571, 42.2687],
            '通辽': [122.2734, 43.6185],
            '乌兰察布': [113.1045, 41.0349],
            '乌海': [106.8282, 39.6770],
            '锡林郭勒盟': [116.0741, 43.9211],
            '兴安盟': [122.0832, 46.0834],
            '阿拉善盟': [105.6884, 38.8398],
            '通化': [125.9384, 41.7288],
            '吉林': [126.5572, 43.8180],
            '四平': [124.3698, 43.1777],
            '辽源': [125.1921, 42.9028],
            '松原': [124.8193, 45.1170],
            '白城': [122.8417, 45.6173],
            '白山': [126.4190, 42.0617],
            '延边朝鲜族自治州': [129.4301, 42.9049],
            '牡丹江': [129.5846, 44.5827],
            '齐齐哈尔': [123.9279, 47.3388],
            '绥化': [126.9800, 46.6323],
            '大庆': [125.0388, 46.5733],
            '伊春': [128.9221, 47.7226],
            '鸡西': [130.9742, 45.3010],
            '鹤岗': [130.3080, 47.3308],
            '双鸭山': [131.1419, 46.6395],
            '七台河': [131.0312, 45.7811],
            '黑河': [127.4282, 50.2450],
            '大兴安岭地区': [124.7340, 52.3153],
            '徐州': [117.1825, 34.2618],
            '常州': [119.9469, 31.7727],
            '南通': [120.8646, 32.0111],
            '连云港': [119.1619, 34.5992],
            '淮安': [119.1642, 33.5951],
            '盐城': [120.1399, 33.3872],
            '扬州': [119.4224, 32.3931],
            '镇江': [119.4543, 32.2007],
            '泰州': [119.9191, 32.4926],
            '宿迁': [118.3162, 33.9646],
            '温州': [120.6546, 28.0192],
            '嘉兴': [120.7508, 30.7626],
            '湖州': [120.1098, 30.8675],
            '绍兴': [120.5853, 30.0000],
            '金华': [119.6466, 29.1162],
            '衢州': [118.8701, 28.9203],
            '舟山': [122.1167, 30.0167],
            '台州': [121.4210, 28.6585],
            '丽水': [119.9142, 28.4438],
            '芜湖': [118.3775, 31.3388],
            '蚌埠': [117.3299, 32.9399],
            '淮南': [117.0291, 32.6240],
            '马鞍山': [118.4860, 31.6765],
            '淮北': [116.7956, 33.9616],
            '铜陵': [117.8219, 30.9449],
            '安庆': [117.0563, 30.5244],
            '黄山': [118.3118, 29.7199],
            '滁州': [118.3186, 32.3175],
            '阜阳': [115.8154, 32.8897],
            '宿州': [116.9806, 33.6325],
            '六安': [116.5099, 31.7392],
            '亳州': [115.7756, 33.8501],
            '池州': [117.4896, 30.6576],
            '宣城': [118.7510, 30.9405],
            '莆田': [119.0079, 25.4316],
            '三明': [117.6190, 26.2397],
            '泉州': [118.5938, 24.9093],
            '漳州': [117.6515, 24.5217],
            '南平': [118.1739, 26.6335],
            '龙岩': [117.0181, 25.0773],
            '宁德': [119.5248, 26.6507],
            '景德镇': [117.2189, 29.2982],
            '萍乡': [113.8512, 27.6235],
            '九江': [115.9920, 29.7132],
            '新余': [114.9221, 27.8133],
            '鹰潭': [117.0323, 28.2386],
            '赣州': [114.9306, 25.8478],
            '吉安': [114.9668, 27.1172],
            '宜春': [114.3787, 27.8190],
            '抚州': [116.3540, 28.0622],
            '上饶': [117.9738, 28.4762],
            '淄博': [118.0579, 36.7807],
            '枣庄': [117.5786, 34.8662],
            '东营': [118.5424, 37.4643],
            '烟台': [121.3913, 37.5393],
            '潍坊': [119.1073, 36.6222],
            '济宁': [116.5872, 35.4132],
            '泰安': [117.1303, 36.1804],
            '威海': [122.1155, 37.5003],
            '日照': [119.4543, 35.4285],
            '莱芜': [117.6541, 36.2292],
            '临沂': [118.3473, 35.0653],
            '德州': [116.2996, 37.4530],
            '聊城': [115.9729, 36.4510],
            '滨州': [117.9728, 37.3871],
            '菏泽': [115.4838, 35.2331],
            '洛阳': [112.4480, 34.7028],
            '开封': [114.3428, 34.8021],
            '平顶山': [113.2985, 33.7526],
            '安阳': [114.3593, 36.1066],
            '鹤壁': [114.1649, 35.7482],
            '新乡': [113.8795, 35.3021],
            '焦作': [113.2465, 35.2433],
            '濮阳': [115.0444, 35.7712],
            '许昌': [113.8257, 34.0209],
            '漯河': [114.0259, 33.5658],
            '三门峡': [111.1822, 34.7642],
            '南阳': [112.5386, 33.0068],
            '商丘': [115.6581, 34.4426],
            '信阳': [114.0859, 32.1354],
            '周口': [114.6322, 33.6207],
            '驻马店': [114.0125, 32.9896],
            '济源': [112.5714, 35.0893],
            '宜昌': [111.3094, 30.7070],
            '黄石': [115.0349, 30.2009],
            '十堰': [110.7879, 32.6555],
            '荆州': [112.2338, 30.3351],
            '荆门': [112.2020, 31.0329],
            '鄂州': [114.8908, 30.3964],
            '孝感': [113.9279, 30.9281],
            '黄冈': [114.8750, 30.4432],
            '咸宁': [114.2846, 29.8301],
            '随州': [113.3927, 31.7289],
            '恩施土家族苗族自治州': [109.4900, 30.3902],
            '仙桃': [113.4824, 30.3732],
            '潜江': [112.8964, 30.4121],
            '天门': [113.1606, 30.6359],
            '神农架林区': [110.7879, 31.7400],
            '衡阳': [112.5621, 26.9004],
            '株洲': [113.1224, 27.8329],
            '湘潭': [112.9469, 27.8273],
            '邵阳': [111.4692, 27.2310],
            '岳阳': [113.0942, 29.3629],
            '常德': [111.6913, 29.0439],
            '张家界': [110.4792, 29.1325],
            '益阳': [112.3725, 28.3028],
            '郴州': [113.0271, 25.7839],
            '永州': [111.6044, 26.2018],
            '怀化': [109.9601, 27.5596],
            '娄底': [111.9960, 27.6496],
            '湘西土家族苗族自治州': [109.7117, 28.3180],
            '株洲': [113.1224, 27.8329],
            '湘潭': [112.9469, 27.8273],
            '邵阳': [111.4692, 27.2310],
            '岳阳': [113.0942, 29.3629],
            '常德': [111.6913, 29.0439],
            '张家界': [110.4792, 29.1325],
            '益阳': [112.3725, 28.3028],
            '郴州': [113.0271, 25.7839],
            '永州': [111.6044, 26.2018],
            '怀化': [109.9601, 27.5596],
            '娄底': [111.9960, 27.6496],
            '湘西土家族苗族自治州': [109.7117, 28.3180],
            '自贡': [104.7797, 29.3326],
            '攀枝花': [101.7185, 26.5854],
            '泸州': [105.3930, 28.8096],
            '德阳': [104.3736, 31.1318],
            '绵阳': [104.7358, 31.4704],
            '广元': [105.8251, 32.4474],
            '遂宁': [105.5822, 30.5068],
            '内江': [105.0426, 29.5900],
            '乐山': [103.7762, 29.5801],
            '南充': [106.1137, 30.7774],
            '眉山': [103.8251, 30.0484],
            '宜宾': [104.6304, 28.7680],
            '广安': [106.6380, 30.4753],
            '达州': [107.5086, 31.2168],
            '雅安': [103.0018, 30.0772],
            '巴中': [106.7474, 31.8645],
            '资阳': [104.6771, 30.1231],
            '阿坝藏族羌族自治州': [102.2128, 31.9401],
            '甘孜藏族自治州': [101.9683, 30.0795],
            '凉山彝族自治州': [102.2519, 27.8842],
            '遵义': [106.9098, 27.7078],
            '六盘水': [104.8249, 26.5941],
            '安顺': [105.9211, 26.2519],
            '毕节': [105.2914, 27.3100],
            '铜仁': [109.1951, 27.7105],
            '黔西南布依族苗族自治州': [104.9000, 25.0990],
            '黔东南苗族侗族自治州': [108.0972, 26.5839],
            '黔南布依族苗族自治州': [107.5003, 26.2541],
            '柳州': [109.4007, 24.3154],
            '桂林': [110.2823, 25.2980],
            '梧州': [111.3184, 23.4700],
            '北海': [109.1200, 21.4808],
            '防城港': [108.3574, 21.6122],
            '钦州': [108.6138, 21.9653],
            '贵港': [109.6016, 23.1326],
            '玉林': [110.1819, 22.6353],
            '百色': [106.6187, 23.9088],
            '贺州': [111.5669, 24.4371],
            '河池': [108.0425, 24.7035],
            '来宾': [109.2433, 23.7559],
            '崇左': [107.3741, 22.4391],
            '铜川': [109.1122, 35.0786],
            '宝鸡': [107.1590, 34.3416],
            '咸阳': [108.7181, 34.3425],
            '渭南': [109.5052, 34.4994],
            '延安': [109.4925, 36.5936],
            '汉中': [107.0214, 33.0761],
            '榆林': [109.7402, 38.2992],
            '安康': [109.0217, 32.7004],
            '商洛': [109.9312, 33.8713],
            '金昌': [102.1782, 38.5106],
            '白银': [104.1514, 36.5422],
            '天水': [105.7208, 34.5785],
            '嘉峪关': [98.2861, 39.8178],
            '武威': [102.6498, 37.9225],
            '张掖': [100.4515, 38.9347],
            '平凉': [106.6834, 35.5290],
            '酒泉': [98.5025, 39.7181],
            '庆阳': [107.6324, 35.7351],
            '定西': [104.6356, 35.5631],
            '陇南': [104.9267, 33.2927],
            '临夏回族自治州': [103.2105, 35.6067],
            '甘南藏族自治州': [102.9234, 34.9444],
            '石嘴山': [106.3893, 38.9811],
            '吴忠': [106.2218, 37.9973],
            '固原': [106.2770, 36.0187],
            '中卫': [105.1894, 37.5052],
            '吴忠': [106.2218, 37.9973],
            '固原': [106.2770, 36.0187],
            '中卫': [105.1894, 37.5052],
            '海外': [0, 0] // 默认海外坐标
        };
        
        // 检查重复城市名称
        Object.keys(cityCoords).forEach(city => {
            if (cityNames.includes(city)) {
                duplicates.push(city);
            } else {
                cityNames.push(city);
            }
        });
        
        if (duplicates.length > 0) {
            console.warn('发现重复的城市名称:', duplicates);
        } else {
            console.log('没有发现重复的城市名称');
        }
        
        // 设置城市坐标数据
        this.cityCoordinates = cityCoords;
    }

    // 初始化地图
    initMap() {
        try {
            // 设置Mapbox访问令牌
            mapboxgl.accessToken = 'pk.eyJ1IjoiZXdmZXJ5bWciLCJhIjoiY21nMGx2eGk1MDduczJsczZnaHR6bjhwdiJ9.KzmFRM8FyRlsTwcdevgdjw';
            
            // 创建地图实例
            this.map = new mapboxgl.Map({
                container: 'map',
                style: 'mapbox://styles/mapbox/dark-v10',
                center: [104.1954, 35.8617], // 中国中心坐标
                zoom: 3.5,
                maxZoom: 12,
                minZoom: 3
            });

            console.log('地图实例创建成功');

            // 添加导航控件
            this.map.addControl(new mapboxgl.NavigationControl());

            // 添加比例尺控件
            this.map.addControl(new mapboxgl.ScaleControl({
                maxWidth: 200,
                unit: 'metric'
            }));

            // 地图加载完成后添加数据源和图层
            this.map.on('load', () => {
                try {
                    console.log('地图开始加载数据源和图层');
                    this.addDataSources();
                    this.addLayers();
                    console.log('地图数据源和图层添加完成');
                    // 地图加载完成后调整尺寸以适应容器
                    this.resizeMap();
                } catch (error) {
                    console.error('地图加载完成后处理出错:', error);
                }
            });

            // 点击标记事件
            this.map.on('click', 'job-markers', (e) => {
                try {
                    if (e.features && e.features.length > 0) {
                        const coordinates = e.features[0].geometry.coordinates.slice();
                        const properties = e.features[0].properties;

                        // 确保弹出框始终可见
                        while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
                            coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
                        }

                        new mapboxgl.Popup()
                            .setLngLat(coordinates)
                            .setHTML(`
                                <div style="max-width: 300px;">
                                    <h4 style="margin: 0 0 10px 0; color: #333;">${properties.city}</h4>
                                    <p style="margin: 5px 0; font-size: 14px;"><strong>岗位数量:</strong> ${properties.count}</p>
                                    <p style="margin: 5px 0; font-size: 14px;"><strong>平均薪资:</strong> ${properties.avg_salary}K</p>
                                </div>
                            `)
                            .addTo(this.map);
                    }
                } catch (error) {
                    console.error('地图点击事件处理出错:', error);
                }
            });

            // 鼠标悬停效果
            this.map.on('mouseenter', 'job-markers', () => {
                try {
                    this.map.getCanvas().style.cursor = 'pointer';
                } catch (error) {
                    console.error('地图鼠标悬停事件处理出错:', error);
                }
            });

            this.map.on('mouseleave', 'job-markers', () => {
                try {
                    this.map.getCanvas().style.cursor = '';
                } catch (error) {
                    console.error('地图鼠标离开事件处理出错:', error);
                }
            });
        } catch (error) {
            console.error('地图初始化出错:', error);
        }
    }

    // 添加数据源
    addDataSources() {
        // 检查数据源是否已经存在，避免重复添加
        if (!this.map.getSource('job-data')) {
            this.map.addSource('job-data', {
                type: 'geojson',
                data: {
                    type: 'FeatureCollection',
                    features: []
                },
                cluster: false // 禁用集群功能，因为我们已经对城市数据进行了聚合
            });
            console.log('数据源job-data添加成功');
        } else {
            console.log('数据源job-data已经存在，跳过添加');
        }
    }

    // 添加图层
    addLayers() {
        // 单个标记图层 - 使用更直观的蓝色到红色渐变
        if (!this.map.getLayer('job-markers')) {
            this.map.addLayer({
                id: 'job-markers',
                type: 'circle',
                source: 'job-data',
                // 移除集群过滤条件，因为已经禁用了集群功能
                paint: {
                    'circle-color': [
                        'interpolate',
                        ['linear'],
                        ['get', 'count'],
                        0, '#3498db',
                        50, '#f39c12',
                        100, '#e74c3c'
                    ],
                    'circle-radius': [
                        'interpolate',
                        ['linear'],
                        ['get', 'count'],
                        0, 8,
                        50, 15,
                        100, 25
                    ],
                    'circle-opacity': 0.8,
                    'circle-stroke-width': 2,
                    'circle-stroke-color': '#fff'
                }
            });
            console.log('图层job-markers添加成功');
        } else {
            console.log('图层job-markers已经存在，跳过添加');
        }

        // 添加标记标签图层（可选）
        if (!this.map.getLayer('job-labels')) {
            this.map.addLayer({
                id: 'job-labels',
                type: 'symbol',
                source: 'job-data',
                // 移除集群过滤条件，因为已经禁用了集群功能
                layout: {
                    'text-field': '{city}',
                    'text-font': ['DIN Offc Pro Medium', 'Arial Unicode MS Regular'],
                    'text-size': 10,
                    'text-offset': [0, 0.5],
                    'text-anchor': 'center',
                    'text-allow-overlap': true // 允许标签重叠，以便查看更多城市
                },
                paint: {
                    'text-color': '#333',
                    'text-halo-color': '#fff',
                    'text-halo-width': 1
                }
            });
            console.log('图层job-labels添加成功');
        } else {
            console.log('图层job-labels已经存在，跳过添加');
        }

        // 添加悬停效果
        this.addHoverEffect();
    }

    // 添加悬停效果
    addHoverEffect() {
        // 创建弹出窗口容器
        this.popup = new mapboxgl.Popup({
            closeButton: false,
            closeOnClick: true
        });

        // 为单个标记添加悬停效果
        this.map.on('mouseenter', 'job-markers', (e) => {
            this.map.getCanvas().style.cursor = 'pointer';
            
            // 处理可能的字段名差异
            const props = e.features[0].properties;
            const city = props.city || props.name || '未知城市';
            const count = props.count || props.value || 0;
            const avg_salary = props.avg_salary || 0;
            
            const coordinates = e.features[0].geometry.coordinates.slice();

            // 确保弹出窗口显示在正确位置
            while (Math.abs(e.lngLat.lng - coordinates[0]) > 180) {
                coordinates[0] += e.lngLat.lng > coordinates[0] ? 360 : -360;
            }

            // 设置弹出窗口内容
            this.popup.setLngLat(coordinates).setHTML(`
                <div style="padding: 10px;">
                    <strong>${city}</strong><br>
                    岗位数量: ${count}<br>
                    平均薪资: ${avg_salary.toLocaleString()}元
                </div>
            `).addTo(this.map);
        });

        this.map.on('mouseleave', 'job-markers', () => {
            this.map.getCanvas().style.cursor = '';
            this.popup.remove();
        });

        // 为集群添加悬停效果
        this.map.on('mouseenter', 'clusters', (e) => {
            this.map.getCanvas().style.cursor = 'pointer';
            
            const { point_count, point_count_abbreviated } = e.features[0].properties;
            const coordinates = e.features[0].geometry.coordinates.slice();

            this.popup.setLngLat(coordinates).setHTML(`
                <div style="padding: 10px;">
                    <strong>集群</strong><br>
                    包含岗位数量: ${point_count.toLocaleString()}<br>
                    覆盖城市数: ${point_count_abbreviated}
                </div>
            `).addTo(this.map);
        });

        this.map.on('mouseleave', 'clusters', () => {
            this.map.getCanvas().style.cursor = '';
            this.popup.remove();
        });
    }

    // 更新地图数据
    updateMapData(cityData) {
        if (!this.map) return;

        console.log('接收到的城市数据数量:', cityData.length);
        console.log('cityCoordinates对象中的城市数量:', Object.keys(this.cityCoordinates).length);
        
        // 城市名称标准化函数
        const normalizeCityName = (cityName) => {
            // 移除常见后缀
            let normalized = cityName.replace(/(市|省|自治区|特别行政区|地区|盟|州)$/g, '');
            // 移除空格
            normalized = normalized.trim();
            return normalized;
        };
        
        // 处理城市数据，确保与generateCityStatistics返回格式兼容
        const features = cityData.map(item => {
            // 处理可能的字段名差异
            let city = item.city || item.name || '未知城市';
            const count = item.count || item.value || 0;
            const avg_salary = item.avg_salary || 0;
            
            // 标准化城市名称
            const normalizedCity = normalizeCityName(city);
            
            // 获取城市坐标，如果没有则使用默认坐标
            let coordinates = this.cityCoordinates[city];
            if (!coordinates) {
                // 尝试使用标准化后的城市名称
                coordinates = this.cityCoordinates[normalizedCity];
                if (!coordinates) {
                    console.log('未找到坐标的城市:', city, '(标准化后:', normalizedCity, ')');
                }
            }
            
            const finalCoordinates = coordinates || [104.1954, 35.8617]; // 默认中国中心
            
            return {
                type: 'Feature',
                geometry: {
                    type: 'Point',
                    coordinates: finalCoordinates
                },
                properties: {
                    city: city,
                    normalizedCity: normalizedCity,
                    count: count,
                    avg_salary: avg_salary,
                    value: count // 为了兼容集群和热力图
                }
            };
        });

        console.log('生成的地图要素数量:', features.length);
        
        // 检查数据源是否存在，如果不存在则添加
        if (!this.map.getSource('job-data')) {
            // 检查地图样式是否已经加载完成
            if (this.map.loaded()) {
                this.addDataSources();
                this.addLayers();
            } else {
                // 如果地图样式尚未加载完成，等待加载完成后再添加数据源和图层
                const handleMapLoad = () => {
                    this.addDataSources();
                    this.addLayers();
                    // 更新数据源
                    const source = this.map.getSource('job-data');
                    if (source) {
                        source.setData({ type: 'FeatureCollection', features: features });
                        console.log('地图数据更新完成');
                    }
                    // 移除事件监听器，避免重复添加
                    this.map.off('load', handleMapLoad);
                };
                
                this.map.on('load', handleMapLoad);
                console.log('地图样式尚未加载完成，已注册load事件监听器');
                return;
            }
        }
        
        // 更新数据源
        const source = this.map.getSource('job-data');
        if (source) {
            source.setData({
                type: 'FeatureCollection',
                features: features
            });
        } else {
            console.error('数据源不存在，无法更新地图数据');
        }
    }

    // 缩放到指定城市
    zoomToCity(city) {
        if (!this.map || !this.cityCoordinates[city]) return;

        this.map.flyTo({
            center: this.cityCoordinates[city],
            zoom: 8,
            duration: 1500
        });
    }

    // 重置地图视图
    resetView() {
        if (!this.map) return;

        this.map.flyTo({
            center: [104.1954, 35.8617],
            zoom: 3.5,
            duration: 1500
        });
    }

    // 高亮显示城市
    highlightCity(city) {
        if (!this.map) return;

        // 添加高亮滤镜
        this.map.setFilter('job-markers', [
            '==', ['get', 'city'], city
        ]);
        
        // 同时高亮标签
        this.map.setFilter('job-labels', [
            '==', ['get', 'city'], city
        ]);
    }

    // 恢复所有城市显示
    showAllCities() {
        if (!this.map) return;
        // 移除过滤条件，显示所有城市
        this.map.setFilter('job-markers', null);
        this.map.setFilter('job-labels', null);
    }

    // 添加热力图效果
    addHeatmapLayer() {
        if (!this.map) return;

        // 检查是否已存在热力图图层
        if (this.map.getLayer('heatmap')) {
            return;
        }

        this.map.addLayer({
            id: 'heatmap',
            type: 'heatmap',
            source: 'job-data',
            maxzoom: 15,
            paint: {
                'heatmap-weight': [
                    'interpolate',
                    ['linear'],
                    ['get', 'count'],
                    0, 0,
                    100, 1
                ],
                'heatmap-intensity': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    0, 1,
                    9, 3
                ],
                'heatmap-color': [
                    'interpolate',
                    ['linear'],
                    ['heatmap-density'],
                    0, 'rgba(33,102,172,0)',
                    0.2, 'rgb(103,169,207)',
                    0.4, 'rgb(209,229,240)',
                    0.6, 'rgb(253,219,199)',
                    0.8, 'rgb(239,138,98)',
                    1, 'rgb(178,24,43)'
                ],
                'heatmap-radius': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    0, 20,
                    9, 30
                ],
                'heatmap-opacity': [
                    'interpolate',
                    ['linear'],
                    ['zoom'],
                    7, 1,
                    9, 0
                ],
            }
        }, 'job-markers');
    }

    // 移除热力图效果
    removeHeatmapLayer() {
        if (!this.map) return;

        if (this.map.getLayer('heatmap')) {
            this.map.removeLayer('heatmap');
        }
    }

    // 切换热力图模式
    toggleHeatmap(enabled) {
        if (enabled) {
            this.addHeatmapLayer();
        } else {
            this.removeHeatmapLayer();
        }
    }

    // 获取城市坐标
    getCityCoordinates(city) {
        return this.cityCoordinates[city] || null;
    }

    // 添加新的城市坐标
    addCityCoordinates(city, coordinates) {
        this.cityCoordinates[city] = coordinates;
    }
    
    // 调整地图大小
    resizeMap() {
        if (this.map) {
            this.map.resize();
        }
    }
}

// 导出地图模块实例
const mapModule = new MapModule();