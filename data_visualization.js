// 数据定义
let data = {
    bar: {
        title: "月度销售额柱状图",
        description: "展示各产品类别的月度销售额对比，食品生鲜类表现最为突出。",
        categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
        sales: [550, 420, 280, 390, 610],
        unit: "百万美元",
        insights: [
            "食品生鲜类销售额最高，达到610百万美元",
            "电子产品表现稳定，位居第二",
            "家居用品销售额相对较低，有提升空间"
        ]
    },
    horizontal: {
        title: "城市消费支出水平柱状图",
        description: "比较四个主要城市在两个季度的消费支出情况。",
        cities: ['北京', '上海', '广州', '深圳'],
        q1: [12000, 11500, 9800, 10500],
        q2: [13500, 12800, 10900, 11900],
        unit: "元",
        insights: [
            "北京和上海消费水平领先其他城市",
            "第二季度所有城市消费均有增长",
            "广州消费增长幅度最大，达11.2%"
        ]
    },
    line: {
        title: "产品类别销售趋势折线图",
        description: "展示各产品类别在半年内的销售趋势变化。",
        categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
        months: ['1月', '2月', '3月', '4月', '5月', '6月'],
        data: [
            [450, 480, 520, 550, 580, 600],
            [380, 400, 420, 410, 430, 450],
            [250, 270, 280, 290, 300, 320],
            [350, 370, 390, 400, 410, 420],
            [550, 580, 600, 610, 620, 630]
        ],
        unit: "百万美元",
        insights: [
            "食品生鲜类保持稳定增长趋势",
            "电子产品增长最为显著",
            "服装鞋帽在4月出现小幅回调"
        ]
    },
    pie: {
        title: "销售额占比饼图",
        description: "各产品类别销售额占总销售额的比例分布。",
        categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
        values: [550, 420, 280, 390, 610],
        unit: "百万美元",
        insights: [
            "食品生鲜占比27.1%，位居第一",
            "电子产品占比24.4%，排名第二",
            "五大品类分布相对均衡"
        ]
    },
    histogram: {
        title: "销售额分布直方图",
        description: "展示销售额数据的频率分布情况，柱子高度表示每个区间的产品数量。",
        // 使用有明显分布特征的数据
        values: [
            // 100-200区间：5个产品
            120, 145, 160, 175, 190,
            // 200-300区间：8个产品  
            210, 230, 250, 270, 290, 210, 230, 250,
            // 300-400区间：12个产品
            310, 330, 350, 370, 390, 310, 330, 350, 370, 390, 310, 330,
            // 400-500区间：8个产品
            410, 430, 450, 470, 490, 410, 430, 450,
            // 500-600区间：5个产品
            510, 530, 550, 570, 590,
            // 600-700区间：2个产品
            610, 630
        ],
        unit: "百万美元",
        insights: [
            "销售额主要集中在300-400百万美元区间（12个产品）",
            "数据呈现明显的正态分布特征",
            "高销售额（600+百万美元）产品数量较少"
        ]
    },
    area: {
        title: "销售趋势面积图",
        description: "展示各产品类别随时间变化的销售趋势，使用填充区域表示。",
        categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
        months: ['1月', '2月', '3月', '4月', '5月', '6月'],
        data: [
            [450, 480, 520, 550, 580, 600],
            [380, 400, 420, 410, 430, 450],
            [250, 270, 280, 290, 300, 320],
            [350, 370, 390, 400, 410, 420],
            [550, 580, 600, 610, 620, 630]
        ],
        unit: "百万美元",
        insights: [
            "总体销售额呈现稳定上升趋势",
            "食品生鲜类始终保持领先地位",
            "各品类季节性波动特征明显"
        ]
    },
    bubble: {
        title: "产品表现气泡图",
        description: "通过气泡大小展示产品综合表现（价格、销量、利润率）。",
        products: ['智能手机', '笔记本电脑', '平板电脑', '智能手表', '无线耳机', '数码相机', '智能电视', '冰箱'],
        sales: [1200, 800, 1500, 3000, 5000, 600, 400, 350],
        prices: [800, 1200, 600, 300, 200, 1500, 2000, 1800],
        profit: [25, 20, 18, 35, 40, 15, 12, 10],
        sizes: [120, 80, 90, 60, 50, 40, 70, 65],
        insights: [
            "无线耳机销量高且利润率高",
            "高端产品销量低但单价高",
            "智能手表在销量和利润间取得平衡"
        ]
    },
    radar: {
        title: "产品特性雷达图",
        description: "从多个维度评估不同产品类别的表现。",
        categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
        dimensions: ['销售额', '利润率', '增长率', '客户满意度', '市场份额'],
        data: [
            [0.8, 0.7, 0.9, 0.8, 0.7],  // 电子产品
            [0.6, 0.8, 0.5, 0.7, 0.6],  // 服装鞋帽
            [0.4, 0.6, 0.7, 0.9, 0.5],  // 家居用品
            [0.7, 0.9, 0.6, 0.8, 0.7],  // 美妆个护
            [0.9, 0.5, 0.8, 0.9, 0.8]   // 食品生鲜
        ],
        insights: [
            "食品生鲜在多个维度表现均衡",
            "美妆个护利润率最高",
            "电子产品增长潜力最大"
        ]
    },
    errorbar: {
        title: "销售预测误差棒图",
        description: "展示销售预测与实际销售之间的误差范围。",
        categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
        actual: [550, 420, 280, 390, 610],
        predicted: [520, 440, 260, 410, 590],
        error: [30, 25, 20, 25, 35],
        unit: "百万美元",
        insights: [
            "食品生鲜预测误差最大，达35百万美元",
            "家居用品预测相对准确",
            "整体预测精度在可接受范围内"
        ]
    },
    box: {
        title: "销售分布箱线图",
        description: "展示各产品类别销售额的分布情况和异常值。",
        categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
        data: [
            [420, 450, 480, 520, 550, 580, 600, 620],  // 电子产品
            [350, 380, 400, 420, 410, 430, 450, 470],  // 服装鞋帽
            [230, 250, 270, 280, 290, 300, 320, 340],  // 家居用品
            [320, 350, 370, 390, 400, 410, 420, 440],  // 美妆个护
            [520, 550, 580, 600, 610, 620, 630, 650]   // 食品生鲜
        ],
        unit: "百万美元",
        insights: [
            "食品生鲜销售额分布最为集中",
            "电子产品存在较多高销售额异常点",
            "各品类销售额分布相对稳定"
        ]
    }
};

// 当前选中的图表类型
let currentChartType = 'bar';

// 图表创建函数
const chartCreators = {
    bar: createBarChart,
    horizontal: createHorizontalBarChart,
    line: createLineChart,
    pie: createPieChart,
    histogram: createHistogram,
    area: createAreaChart,
    bubble: createBubbleChart,
    radar: createRadarChart,
    errorbar: createErrorBarChart,
    box: createBoxPlot
};

// 初始化页面
document.addEventListener('DOMContentLoaded', function() {
    console.log('页面加载完成，初始化图表...');
    // 默认显示柱状图
    initChart('bar');
    
    // 添加导航按钮事件监听
    document.querySelectorAll('.nav-btn').forEach(button => {
        button.addEventListener('click', function() {
            // 移除所有按钮的active类
            document.querySelectorAll('.nav-btn').forEach(btn => {
                btn.classList.remove('active');
            });
            
            // 为当前按钮添加active类
            this.classList.add('active');
            
            // 更新图表
            const chartType = this.getAttribute('data-chart');
            currentChartType = chartType;
            console.log('切换到图表类型:', chartType);
            initChart(chartType);
        });
    });

    // 数据输入功能
    setupDataInput();
});

// 设置数据输入功能
function setupDataInput() {
    const modal = document.getElementById('custom-data-modal');
    const customDataBtn = document.getElementById('custom-data-btn');
    const closeBtn = document.querySelector('.close');
    const applyBtn = document.getElementById('apply-data');
    const resetBtn = document.getElementById('reset-data');
    const importExcelBtn = document.getElementById('import-excel');
    const excelFileInput = document.getElementById('excel-file');
    const chartTypeSelect = document.getElementById('chart-type-select');

    // 打开模态框
    customDataBtn.addEventListener('click', function() {
        updateDataExample();
        document.getElementById('data-json').value = JSON.stringify(data[currentChartType], null, 2);
        modal.style.display = 'block';
    });

    // 关闭模态框
    closeBtn.addEventListener('click', function() {
        modal.style.display = 'none';
    });

    // 点击模态框外部关闭
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    // 应用数据
    applyBtn.addEventListener('click', function() {
        try {
            const newData = JSON.parse(document.getElementById('data-json').value);
            data[currentChartType] = { ...data[currentChartType], ...newData };
            initChart(currentChartType);
            modal.style.display = 'none';
            showNotification('数据应用成功！', 'success');
        } catch (error) {
            showNotification('数据格式错误，请检查JSON格式', 'error');
        }
    });

    // 重置数据
    resetBtn.addEventListener('click', function() {
        resetDataToDefault();
        initChart(currentChartType);
        modal.style.display = 'none';
        showNotification('数据已重置为默认值', 'info');
    });

    // 导入Excel数据
    importExcelBtn.addEventListener('click', function() {
        if (excelFileInput.files.length === 0) {
            showNotification('请选择Excel文件', 'error');
            return;
        }
        importExcelData(excelFileInput.files[0]);
    });

    // 图表类型选择
    chartTypeSelect.addEventListener('change', function() {
        const selectedType = this.value;
        // 更新导航按钮状态
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
            if (btn.getAttribute('data-chart') === selectedType) {
                btn.classList.add('active');
            }
        });
        currentChartType = selectedType;
        initChart(selectedType);
    });
}

// 简化的直方图函数
function createHistogram(element, data) {
    console.log('创建直方图，数据长度:', data.values.length);
    
    const trace = {
        x: data.values,
        type: 'histogram',
        marker: {
            color: 'rgba(55,128,191,0.7)',
            line: {
                color: 'rgba(55,128,191,1.0)',
                width: 1
            }
        },
        opacity: 0.7,
        nbinsx: 6, // 减少分箱数量，让分布更明显
        autobinx: false,
        xbins: {
            start: 100,
            end: 700,
            size: 100 // 每个bin 100的宽度
        }
    };

    const layout = {
        title: { 
            text: '销售额分布直方图',
            font: { size: 16 }
        },
        xaxis: { 
            title: { text: `销售额（${data.unit}）` },
            gridcolor: '#e1e5e9'
        },
        yaxis: { 
            title: { text: '产品数量' },
            gridcolor: '#e1e5e9'
        },
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)',
        bargap: 0, // 关键：柱子之间没有间隙
        margin: {
            l: 60,
            r: 40,
            b: 60,
            t: 80,
            pad: 10
        }
    };

    try {
        Plotly.newPlot(element, [trace], layout, getChartConfig());
        console.log('直方图创建成功');
    } catch (error) {
        console.error('直方图创建失败:', error);
        showNotification('直方图创建失败: ' + error.message, 'error');
    }
}

// 修复的面积图函数
function createAreaChart(element, data) {
    console.log('创建面积图，数据:', data);
    
    const colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];
    
    // 为每个产品类别创建trace
    const traces = data.categories.map((category, index) => {
        return {
            x: data.months,
            y: data.data[index],
            name: category,
            type: 'scatter',
            mode: 'lines',
            line: { 
                color: colors[index],
                width: 2
            },
            fill: 'tonexty', // 填充到前一个trace
            fillcolor: colors[index] + '40' // 添加透明度
        };
    });

    const layout = {
        title: { 
            text: '产品类别销售趋势面积图',
            font: { size: 16 }
        },
        xaxis: { 
            title: { text: '月份' },
            gridcolor: '#e1e5e9'
        },
        yaxis: { 
            title: { text: `销售额（${data.unit}）` },
            gridcolor: '#e1e5e9'
        },
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)',
        hovermode: 'x unified',
        legend: {
            orientation: 'h',
            x: 0,
            y: 1.1,
            bgcolor: 'rgba(255,255,255,0.8)'
        },
        margin: {
            l: 60,
            r: 40,
            b: 60,
            t: 80,
            pad: 10
        }
    };

    try {
        Plotly.newPlot(element, traces, layout, getChartConfig());
        console.log('面积图创建成功');
    } catch (error) {
        console.error('面积图创建失败:', error);
        showNotification('面积图创建失败: ' + error.message, 'error');
    }
}

// 其他图表创建函数保持不变...
function createBarChart(element, data) {
    console.log('创建柱状图，数据:', data);
    
    const trace = {
        x: data.categories,
        y: data.sales,
        type: 'bar',
        marker: {
            color: ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'],
            line: {
                color: 'rgba(0,0,0,0.5)',
                width: 1
            }
        },
        text: data.sales.map(val => `${val} ${data.unit}`),
        textposition: 'auto'
    };

    const layout = {
        title: {
            text: '电商平台月度销售额',
            font: { size: 16 }
        },
        xaxis: {
            title: { text: '产品类别' },
            tickangle: -45
        },
        yaxis: {
            title: { text: `销售额（${data.unit}）` },
            gridcolor: '#e1e5e9'
        },
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot(element, [trace], layout, getChartConfig());
}

function createHorizontalBarChart(element, data) {
    const trace1 = {
        y: data.cities,
        x: data.q1,
        name: '第一季度',
        type: 'bar',
        orientation: 'h',
        marker: { color: 'rgba(55,128,191,0.7)' }
    };

    const trace2 = {
        y: data.cities,
        x: data.q2,
        name: '第二季度',
        type: 'bar',
        orientation: 'h',
        marker: { color: 'rgba(255,153,51,0.7)' }
    };

    const layout = {
        title: { text: '城市消费支出对比' },
        xaxis: { title: { text: `消费支出（${data.unit}）` } },
        yaxis: { title: { text: '城市' } },
        barmode: 'group',
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot(element, [trace1, trace2], layout, getChartConfig());
}

function createLineChart(element, data) {
    const colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];
    const traces = data.categories.map((category, index) => {
        return {
            x: data.months,
            y: data.data[index],
            type: 'scatter',
            mode: 'lines+markers',
            name: category,
            line: { color: colors[index], width: 2 },
            marker: { color: colors[index], size: 6 }
        };
    });

    const layout = {
        title: { text: '产品类别销售趋势' },
        xaxis: { title: { text: '月份' } },
        yaxis: { title: { text: `销售额（${data.unit}）` } },
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot(element, traces, layout, getChartConfig());
}

function createPieChart(element, data) {
    const trace = {
        labels: data.categories,
        values: data.values,
        type: 'pie',
        marker: {
            colors: ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd']
        },
        textinfo: 'label+percent',
        hoverinfo: 'label+value+percent'
    };

    const layout = {
        title: { text: '销售额占比分布' },
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)',
        showlegend: true
    };

    Plotly.newPlot(element, [trace], layout, getChartConfig());
}

function createBubbleChart(element, data) {
    const trace = {
        x: data.prices,
        y: data.sales,
        mode: 'markers',
        marker: {
            size: data.sizes,
            color: data.profit,
            colorscale: 'Viridis',
            showscale: true,
            colorbar: {
                title: '利润率 (%)'
            }
        },
        text: data.products,
        type: 'scatter'
    };

    const layout = {
        title: { text: '产品表现气泡图' },
        xaxis: { title: { text: '价格（美元）' } },
        yaxis: { title: { text: '销量（台）' } },
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot(element, [trace], layout, getChartConfig());
}

function createRadarChart(element, data) {
    const colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];
    const traces = data.categories.map((category, index) => {
        return {
            type: 'scatterpolar',
            r: [...data.data[index], data.data[index][0]],
            theta: [...data.dimensions, data.dimensions[0]],
            fill: 'toself',
            name: category,
            line: { color: colors[index] },
            fillcolor: colors[index] + '40'
        };
    });

    const layout = {
        title: { text: '产品特性雷达图' },
        polar: {
            radialaxis: {
                visible: true,
                range: [0, 1]
            }
        },
        showlegend: true,
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot(element, traces, layout, getChartConfig());
}

function createErrorBarChart(element, data) {
    const trace = {
        x: data.categories,
        y: data.actual,
        type: 'scatter',
        mode: 'markers',
        name: '实际销售额',
        error_y: {
            type: 'data',
            array: data.error,
            visible: true,
            color: '#ff7f0e',
            thickness: 2
        },
        marker: {
            size: 10,
            color: '#1f77b4'
        }
    };

    const trace2 = {
        x: data.categories,
        y: data.predicted,
        type: 'scatter',
        mode: 'markers',
        name: '预测销售额',
        marker: {
            size: 10,
            color: '#ff7f0e',
            symbol: 'diamond'
        }
    };

    const layout = {
        title: { text: '销售预测误差棒图' },
        xaxis: { title: { text: '产品类别' } },
        yaxis: { title: { text: `销售额（${data.unit}）` } },
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot(element, [trace, trace2], layout, getChartConfig());
}

function createBoxPlot(element, data) {
    const colors = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd'];
    const traces = data.categories.map((category, index) => {
        return {
            y: data.data[index],
            type: 'box',
            name: category,
            marker: { color: colors[index] },
            boxpoints: 'all'
        };
    });

    const layout = {
        title: { text: '销售额分布箱线图' },
        xaxis: { title: { text: '产品类别' } },
        yaxis: { title: { text: `销售额（${data.unit}）` } },
        plot_bgcolor: 'rgba(0,0,0,0)',
        paper_bgcolor: 'rgba(0,0,0,0)'
    };

    Plotly.newPlot(element, traces, layout, getChartConfig());
}

// 更新数据示例格式
function updateDataExample() {
    const example = {
        bar: {
            title: "月度销售额柱状图",
            description: "展示各产品类别的月度销售额对比",
            categories: ["产品A", "产品B", "产品C"],
            sales: [100, 200, 150],
            unit: "万元",
            insights: ["洞察1", "洞察2", "洞察3"]
        },
        pie: {
            title: "销售额占比饼图",
            description: "各产品类别销售额占比",
            categories: ["产品A", "产品B", "产品C"],
            values: [100, 200, 150],
            unit: "万元",
            insights: ["洞察1", "洞察2", "洞察3"]
        },
        histogram: {
            title: "销售额分布直方图",
            description: "展示销售额数据的频率分布情况",
            values: [100, 120, 130, 140, 150, 160, 170, 180, 190, 200],
            unit: "万元",
            insights: ["洞察1", "洞察2", "洞察3"]
        },
        area: {
            title: "销售趋势面积图",
            description: "展示各产品类别随时间变化的销售趋势",
            categories: ["产品A", "产品B", "产品C"],
            months: ["1月", "2月", "3月"],
            data: [
                [100, 120, 150],
                [80, 90, 100],
                [60, 70, 80]
            ],
            unit: "万元",
            insights: ["洞察1", "洞察2", "洞察3"]
        }
    };

    document.getElementById('data-example').textContent = 
        JSON.stringify(example[currentChartType], null, 2);
}

// 重置数据到默认值
function resetDataToDefault() {
    const defaultData = {
        bar: {
            title: "月度销售额柱状图",
            description: "展示各产品类别的月度销售额对比，食品生鲜类表现最为突出。",
            categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
            sales: [550, 420, 280, 390, 610],
            unit: "百万美元",
            insights: [
                "食品生鲜类销售额最高，达到610百万美元",
                "电子产品表现稳定，位居第二",
                "家居用品销售额相对较低，有提升空间"
            ]
        },
        pie: {
            title: "销售额占比饼图",
            description: "各产品类别销售额占总销售额的比例分布。",
            categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
            values: [550, 420, 280, 390, 610],
            unit: "百万美元",
            insights: [
                "食品生鲜占比27.1%，位居第一",
                "电子产品占比24.4%，排名第二",
                "五大品类分布相对均衡"
            ]
        },
        histogram: {
            title: "销售额分布直方图",
            description: "展示销售额数据的频率分布情况，使用连续数据分箱显示。",
            values: [120, 145, 160, 175, 190, 210, 230, 250, 270, 290, 
                    310, 330, 350, 370, 390, 410, 430, 450, 470, 490,
                    510, 530, 550, 570, 590, 610, 630, 650, 670, 690],
            unit: "百万美元",
            insights: [
                "销售额主要集中在300-500百万美元区间",
                "数据呈现近似正态分布",
                "高销售额产品数量相对较少"
            ]
        },
        area: {
            title: "销售趋势面积图",
            description: "展示各产品类别随时间变化的销售趋势，使用填充区域表示。",
            categories: ['电子产品', '服装鞋帽', '家居用品', '美妆个护', '食品生鲜'],
            months: ['1月', '2月', '3月', '4月', '5月', '6月'],
            data: [
                [450, 480, 520, 550, 580, 600],
                [380, 400, 420, 410, 430, 450],
                [250, 270, 280, 290, 300, 320],
                [350, 370, 390, 400, 410, 420],
                [550, 580, 600, 610, 620, 630]
            ],
            unit: "百万美元",
            insights: [
                "总体销售额呈现稳定上升趋势",
                "食品生鲜类始终保持领先地位",
                "各品类季节性波动特征明显"
            ]
        }
    };

    data[currentChartType] = defaultData[currentChartType];
}

// 导入Excel数据
function importExcelData(file) {
    const reader = new FileReader();
    
    reader.onload = function(e) {
        try {
            const dataArray = new Uint8Array(e.target.result);
            const workbook = XLSX.read(dataArray, { type: 'array' });
            
            // 获取第一个工作表
            const worksheet = workbook.Sheets[workbook.SheetNames[0]];
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
            
            // 处理导入的数据
            processImportedData(jsonData);
            showNotification('Excel数据导入成功！', 'success');
            
        } catch (error) {
            showNotification('Excel文件读取失败: ' + error.message, 'error');
        }
    };
    
    reader.onerror = function() {
        showNotification('文件读取失败', 'error');
    };
    
    reader.readAsArrayBuffer(file);
}

// 处理导入的Excel数据
function processImportedData(excelData) {
    if (excelData.length < 2) {
        showNotification('Excel数据格式不正确', 'error');
        return;
    }

    const headers = excelData[0];
    const rows = excelData.slice(1);
    
    switch(currentChartType) {
        case 'bar':
            const categories = [];
            const sales = [];
            rows.forEach(row => {
                if (row.length >= 2) {
                    categories.push(row[0]);
                    sales.push(parseFloat(row[1]) || 0);
                }
            });
            data.bar.categories = categories;
            data.bar.sales = sales;
            break;
            
        case 'pie':
            const pieCategories = [];
            const values = [];
            rows.forEach(row => {
                if (row.length >= 2) {
                    pieCategories.push(row[0]);
                    values.push(parseFloat(row[1]) || 0);
                }
            });
            data.pie.categories = pieCategories;
            data.pie.values = values;
            break;
            
        case 'histogram':
            const histogramValues = [];
            rows.forEach(row => {
                if (row.length >= 1) {
                    const value = parseFloat(row[0]) || 0;
                    if (value > 0) {
                        histogramValues.push(value);
                    }
                }
            });
            data.histogram.values = histogramValues;
            break;
            
        case 'area':
            const areaMonths = headers.slice(1);
            const areaCategories = [];
            const areaData = [];
            
            rows.forEach(row => {
                if (row.length > 0) {
                    areaCategories.push(row[0]);
                    const productData = row.slice(1).map(val => parseFloat(val) || 0);
                    areaData.push(productData);
                }
            });
            
            data.area.months = areaMonths;
            data.area.categories = areaCategories;
            data.area.data = areaData;
            break;
    }
    
    initChart(currentChartType);
}

// 显示通知
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        border-radius: 8px;
        color: white;
        font-weight: 500;
        z-index: 1001;
        transition: all 0.3s ease;
        ${type === 'success' ? 'background: #00b894;' : ''}
        ${type === 'error' ? 'background: #d63031;' : ''}
        ${type === 'info' ? 'background: #0984e3;' : ''}
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.opacity = '0';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// 初始化图表
function initChart(chartType) {
    console.log('初始化图表:', chartType);
    
    const chartData = data[chartType];
    const chartElement = document.getElementById('chart');
    const titleElement = document.getElementById('current-chart-title');
    const descriptionElement = document.getElementById('chart-description');
    
    if (!chartData) {
        console.error('图表数据未找到:', chartType);
        showNotification('图表数据未找到', 'error');
        return;
    }
    
    // 更新标题和描述
    titleElement.textContent = chartData.title;
    descriptionElement.textContent = chartData.description;
    
    // 更新数据洞察
    updateInsights(chartData.insights);
    
    // 创建图表
    if (chartCreators[chartType]) {
        chartCreators[chartType](chartElement, chartData);
    } else {
        console.error('图表创建函数未找到:', chartType);
        showNotification('图表类型不支持', 'error');
    }
}

// 更新数据洞察内容
function updateInsights(insights) {
    const insightsContainer = document.getElementById('insights-content');
    insightsContainer.innerHTML = '';
    
    insights.forEach(insight => {
        const insightCard = document.createElement('div');
        insightCard.className = 'insight-card';
        insightCard.innerHTML = `
            <h4>数据洞察</h4>
            <p>${insight}</p>
        `;
        insightsContainer.appendChild(insightCard);
    });
}

// 通用图表配置
function getChartConfig() {
    return {
        responsive: true,
        displayModeBar: true,
        displaylogo: false,
        modeBarButtonsToRemove: ['pan2d', 'lasso2d', 'select2d'],
        scrollZoom: true
    };
}