// 选项卡切换功能
document.querySelectorAll('.tab-item').forEach(item => {
  item.addEventListener('click', function() {
    const tabContainer = this.closest('.tab-container');
    const tabIndex = Array.from(tabContainer.querySelectorAll('.tab-item')).indexOf(this);
    
    // 更新活跃选项卡
    tabContainer.querySelectorAll('.tab-item').forEach(tab => {
      tab.classList.remove('active');
    });
    this.classList.add('active');
    
    // 显示对应内容
    tabContainer.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    tabContainer.querySelectorAll('.tab-content')[tabIndex].classList.add('active');
  });
});

// 初始化页面时渲染知识库
document.addEventListener('DOMContentLoaded', function() {
  // 确保知识库数据存在
  if (!localStorage.getItem('userKnowledgeBase')) {
    localStorage.setItem('userKnowledgeBase', JSON.stringify([]));
  }
});

// 关于我们页面的标签切换功能
document.querySelectorAll('.tab-item[data-tab]').forEach(item => {
  item.addEventListener('click', function() {
    const tabContainer = this.closest('.tab-container');
    const tabId = this.getAttribute('data-tab');
    
    // 更新活跃选项卡
    tabContainer.querySelectorAll('.tab-item').forEach(tab => {
      tab.classList.remove('active');
    });
    this.classList.add('active');
    
    // 显示对应内容
    tabContainer.querySelectorAll('.tab-content').forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active');
  });
});

