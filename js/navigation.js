// 页面导航功能
document.querySelectorAll('.menu-item').forEach(item => {
  item.addEventListener('click', function() {
    // 更新活跃菜单项
    document.querySelectorAll('.menu-item').forEach(i => {
      i.classList.remove('active');
    });
    this.classList.add('active');

    // 显示对应页面
    const targetId = this.getAttribute('data-page');
    document.querySelectorAll('.page-section').forEach(section => {
      section.style.display = 'none';
    });
    document.getElementById(targetId).style.display = 'block';

    // 如果是知识图谱页面，初始化图表
    if (targetId === 'graph') {
      // 延迟初始化，确保DOM已完全渲染
      setTimeout(initKnowledgeGraph, 100);
    }
    
    // 如果是知识库页面，渲染知识库
    if (targetId === 'knowledge') {
      // 延迟初始化，确保DOM已完全渲染
      setTimeout(renderKnowledgeBase, 100);
    }
  });
});

// 首页跳转功能函数
function jumpToPage(pageId) {
  // 更新活跃菜单项
  document.querySelectorAll('.menu-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // 找到对应的菜单项并激活
  const targetMenuItem = document.querySelector(`.menu-item[data-page="${pageId}"]`);
  if (targetMenuItem) {
    targetMenuItem.classList.add('active');
  }

  // 隐藏所有页面
  document.querySelectorAll('.page-section').forEach(section => {
    section.style.display = 'none';
  });
  
  // 显示目标页面
  const targetPage = document.getElementById(pageId);
  if (targetPage) {
    targetPage.style.display = 'block';
  }

  // 如果是知识图谱页面，初始化图表
  if (pageId === 'graph') {
    setTimeout(initKnowledgeGraph, 100);
  }
  
  // 如果是知识库页面，渲染知识库
  if (pageId === 'knowledge') {
    setTimeout(renderKnowledgeBase, 100);
  }
  
  // 如果是AI页面，初始化AI对话
  if (pageId === 'ai') {
    setTimeout(function() {
      initializeConversation();
      bindAIChatEvents();
    }, 100);
  }
}

// 子页面导航功能
document.querySelectorAll('.subpage-btn').forEach(btn => {
  btn.addEventListener('click', function() {
    const parentSection = this.closest('.page-section');
    const subpageId = this.getAttribute('data-subpage');

    // 更新活跃子页面按钮
    parentSection.querySelectorAll('.subpage-btn').forEach(b => {
      b.classList.remove('active');
    });
    this.classList.add('active');

    // 显示对应子页面
    parentSection.querySelectorAll('.graph-subpage, .study-subpage').forEach(page => {
      page.style.display = 'none';
    });
    document.getElementById(subpageId).style.display = 'block';

    // 初始化对应页面的图表
    if (subpageId === 'graph-subject-view') {
      setTimeout(initSubjectGraph, 100);
    } else if (subpageId === 'study-analytics-view') {
      setTimeout(initAnalyticsCharts, 100);
    } else if (subpageId === 'graph-main') {
      setTimeout(initKnowledgeGraph, 100);
    } else if (subpageId === 'graph-timeline-view') {
      setTimeout(initTimelineChart, 100);
    }
  });
});

// 常用网站链接功能
document.getElementById('links-card').addEventListener('click', function(e) {
  e.stopPropagation();
  document.getElementById('links-menu').style.display = 'flex';
});

// 关闭链接菜单
document.getElementById('close-links-menu').addEventListener('click', function(e) {
  e.stopPropagation();
  document.getElementById('links-menu').style.display = 'none';
});

// 点击菜单外部关闭
document.addEventListener('click', function(e) {
  const linksMenu = document.getElementById('links-menu');
  if (linksMenu.style.display === 'flex' && !linksMenu.contains(e.target) && e.target.id !== 'links-card') {
    linksMenu.style.display = 'none';
  }
});

// 阻止链接点击事件冒泡
document.querySelectorAll('.link-item').forEach(link => {
  link.addEventListener('click', function(e) {
    e.stopPropagation();
  });
});

