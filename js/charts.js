// 初始化知识图谱主视图 - 修复版
function initKnowledgeGraph() {
  const chartDom = document.getElementById('knowledge-graph');
  if (!chartDom) return;
  
  // 确保容器有正确的高度
  chartDom.style.height = '100%';
  chartDom.style.minHeight = '500px';
  
  const myChart = echarts.init(chartDom);
  const option = {
    title: {
      text: '个人知识图谱',
      subtext: '基于您的学习数据生成',
      left: 'center'
    },
    tooltip: {},
    animationDurationUpdate: 1500,
    animationEasingUpdate: 'quinticInOut',
    series: [{
      type: 'graph',
      layout: 'force',
      force: {
        repulsion: 200,
        edgeLength: 100
      },
      data: [{
        id: '0',
        name: '企业估值',
        symbolSize: 40,
        itemStyle: {
          color: '#2d74da'
        }
      }, {
        id: '1',
        name: 'DCF模型',
        symbolSize: 25,
        itemStyle: {
          color: '#10b981'
        }
      }, {
        id: '2',
        name: '相对估值',
        symbolSize: 25,
        itemStyle: {
          color: '#10b981'
        }
      }, {
        id: '3',
        name: '资本预算',
        symbolSize: 30,
        itemStyle: {
          color: '#2d74da'
        }
      }, {
        id: '4',
        name: 'NPV',
        symbolSize: 20,
        itemStyle: {
          color: '#f59e0b'
        }
      }, {
        id: '5',
        name: 'IRR',
        symbolSize: 20,
        itemStyle: {
          color: '#f59e0b'
        }
      }, {
        id: '6',
        name: '宏观经济',
        symbolSize: 35,
        itemStyle: {
          color: '#2d74da'
        }
      }, {
        id: '7',
        name: '货币政策',
        symbolSize: 25,
        itemStyle: {
          color: '#10b981'
        }
      }, {
        id: '8',
        name: '利率',
        symbolSize: 20,
        itemStyle: {
          color: '#f59e0b'
        }
      }],
      links: [{
        source: '0',
        target: '1'
      }, {
        source: '0',
        target: '2'
      }, {
        source: '0',
        target: '3'
      }, {
        source: '3',
        target: '4'
      }, {
        source: '3',
        target: '5'
      }, {
        source: '6',
        target: '7'
      }, {
        source: '7',
        target: '8'
      }, {
        source: '0',
        target: '6'
      }],
      lineStyle: {
        opacity: 0.9,
        width: 2,
        curveness: 0.1
      }
    }]
  };
  
  myChart.setOption(option);
  
  // 响应窗口大小变化
  window.addEventListener('resize', function() {
    myChart.resize();
  });
}

// 初始化学科视图图表
function initSubjectGraph() {
  const chartDom = document.getElementById('subject-graph');
  if (!chartDom) return;
  
  const myChart = echarts.init(chartDom);
  const option = {
    title: {
      text: '金融学知识结构',
      subtext: '基于您的学习数据生成',
      left: 'center'
    },
    tooltip: {},
    series: [{
      type: 'tree',
      data: [{
        name: '金融学',
        children: [{
          name: '公司金融',
          children: [{
            name: '资本预算',
            children: [
              { name: 'NPV' },
              { name: 'IRR' },
              { name: '投资回收期' }
            ]
          }, {
            name: '资本结构',
            children: [
              { name: 'MM理论' },
              { name: '权衡理论' },
              { name: '优序融资理论' }
            ]
          }, {
            name: '股利政策',
            children: [
              { name: '股利无关论' },
              { name: '一鸟在手理论' },
              { name: '税差理论' }
            ]
          }]
        }, {
          name: '投资学',
          children: [{
            name: '投资组合理论',
            children: [
              { name: '马科维茨模型' },
              { name: '有效市场假说' },
              { name: '行为金融学' }
            ]
          }, {
            name: '资产定价',
            children: [
              { name: 'CAPM' },
              { name: 'APT' },
              { name: 'Fama-French模型' }
            ]
          }]
        }, {
          name: '金融市场',
          children: [{
            name: '股票市场',
            children: [
              { name: 'IPO' },
              { name: '二级市场' },
              { name: '市场微观结构' }
            ]
          }, {
            name: '债券市场',
            children: [
              { name: '利率期限结构' },
              { name: '信用风险' },
              { name: '债券定价' }
            ]
          }]
        }]
      }],
      top: '10%',
      bottom: '10%',
      layout: 'radial',
      symbol: 'emptyCircle',
      symbolSize: 7,
      initialTreeDepth: 2,
      animationDurationUpdate: 750,
      emphasis: {
        focus: 'descendant'
      },
      lineStyle: {
        color: '#ccc',
        width: 2
      },
      itemStyle: {
        color: '#2d74da',
        borderColor: '#2d74da'
      },
      label: {
        position: 'left',
        verticalAlign: 'middle',
        align: 'right'
      },
      leaves: {
        label: {
          position: 'right',
          verticalAlign: 'middle',
          align: 'left'
        }
      }
    }]
  };
  
  myChart.setOption(option);
  
  // 响应窗口大小变化
  window.addEventListener('resize', function() {
    myChart.resize();
  });
}

// 初始化学习分析图表
function initAnalyticsCharts() {
  // 时间分布图表
  const timeChart = echarts.init(document.getElementById('time-chart'));
  const timeOption = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['学习时长', '完成任务']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['周一', '周二', '周三', '周四', '周五', '周六', '周日']
    },
    yAxis: {
      type: 'value'
    },
    series: [
      {
        name: '学习时长',
        type: 'line',
        stack: '总量',
        data: [2.5, 3.2, 2.8, 4.0, 3.5, 2.0, 1.5],
        smooth: true,
        lineStyle: {
          width: 3
        }
      },
      {
        name: '完成任务',
        type: 'line',
        stack: '总量',
        data: [3, 2, 4, 2, 3, 1, 0],
        smooth: true,
        lineStyle: {
          width: 3
        }
      }
    ]
  };
  timeChart.setOption(timeOption);
  
  // 学科分布图表
  const subjectChart = echarts.init(document.getElementById('subject-chart'));
  const subjectOption = {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      orient: 'vertical',
      left: 'left'
    },
    series: [
      {
        name: '学习时间分布',
        type: 'pie',
        radius: '70%',
        data: [
          { value: 12.5, name: '投资银行学' },
          { value: 10.2, name: '公司金融' },
          { value: 8.7, name: '宏观经济学' },
          { value: 7.3, name: '金融市场学' },
          { value: 6.8, name: '其他科目' }
        ],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)'
          }
        }
      }
    ]
  };
  subjectChart.setOption(subjectOption);
  
  // 学习效率图表
  const efficiencyChart = echarts.init(document.getElementById('efficiency-chart'));
  const efficiencyOption = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'value',
      boundaryGap: [0, 0.01]
    },
    yAxis: {
      type: 'category',
      data: ['投资银行学', '公司金融', '宏观经济学', '金融市场学', '财务管理']
    },
    series: [
      {
        name: '学习效率',
        type: 'bar',
        data: [85, 73, 90, 68, 79],
        itemStyle: {
          color: function(params) {
            const colorList = ['#2d74da', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];
            return colorList[params.dataIndex];
          }
        }
      }
    ]
  };
  efficiencyChart.setOption(efficiencyOption);
  
  // 响应窗口大小变化
  window.addEventListener('resize', function() {
    timeChart.resize();
    subjectChart.resize();
    efficiencyChart.resize();
  });
}

// 新增：初始化时间线图表
function initTimelineChart() {
  const chartDom = document.getElementById('timeline-chart');
  if (!chartDom) return;
  
  const myChart = echarts.init(chartDom);
  const option = {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: ['概念数量', '关联数量', '学习时长']
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: ['1月', '2月', '3月', '4月', '5月', '6月']
    },
    yAxis: [
      {
        type: 'value',
        name: '数量',
        position: 'left'
      },
      {
        type: 'value',
        name: '小时',
        position: 'right'
      }
    ],
    series: [
      {
        name: '概念数量',
        type: 'line',
        data: [45, 68, 92, 118, 142, 156],
        smooth: true,
        lineStyle: {
          width: 3,
          color: '#2d74da'
        }
      },
      {
        name: '关联数量',
        type: 'line',
        data: [12, 18, 25, 32, 38, 42],
        smooth: true,
        lineStyle: {
          width: 3,
          color: '#10b981'
        }
      },
      {
        name: '学习时长',
        type: 'bar',
        yAxisIndex: 1,
        data: [42, 58, 65, 72, 68, 70],
        itemStyle: {
          color: '#f59e0b'
        }
      }
    ]
  };
  
  myChart.setOption(option);
  
  window.addEventListener('resize', function() {
    myChart.resize();
  });
}

