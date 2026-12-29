// 文件上传功能
let selectedFiles = [];

// 上传按钮点击事件
document.getElementById('upload-btn').addEventListener('click', function() {
  document.getElementById('upload-modal').style.display = 'flex';
});

// 关闭上传模态框
document.getElementById('close-upload').addEventListener('click', closeUploadModal);
document.getElementById('cancel-upload').addEventListener('click', closeUploadModal);

// 点击上传区域触发文件选择
document.getElementById('upload-area').addEventListener('click', function() {
  document.getElementById('file-input').click();
});

// 拖拽上传功能
document.getElementById('upload-area').addEventListener('dragover', function(e) {
  e.preventDefault();
  this.style.borderColor = 'var(--secondary)';
  this.style.backgroundColor = 'var(--light)';
});

document.getElementById('upload-area').addEventListener('dragleave', function(e) {
  e.preventDefault();
  this.style.borderColor = 'var(--border)';
  this.style.backgroundColor = 'transparent';
});

document.getElementById('upload-area').addEventListener('drop', function(e) {
  e.preventDefault();
  this.style.borderColor = 'var(--border)';
  this.style.backgroundColor = 'transparent';
  handleFiles(e.dataTransfer.files);
});

// 文件选择处理
document.getElementById('file-input').addEventListener('change', function(e) {
  handleFiles(e.target.files);
});

function handleFiles(files) {
  const fileList = document.getElementById('file-list');
  fileList.innerHTML = '';

  selectedFiles = Array.from(files);
  
  selectedFiles.forEach((file, index) => {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    fileItem.style.cssText = 'display: flex; justify-content: space-between; align-items: center; padding: 10px; background: var(--light); border-radius: 5px; margin-bottom: 5px;';
    
    const fileInfo = document.createElement('div');
    fileInfo.style.cssText = 'display: flex; align-items: center; gap: 10px;';
    
    const fileIcon = document.createElement('i');
    fileIcon.className = getFileIcon(file.name);
    fileIcon.style.color = 'var(--secondary)';
    
    const fileName = document.createElement('span');
    fileName.textContent = file.name;
    fileName.style.fontSize = '14px';
    
    const fileSize = document.createElement('span');
    fileSize.textContent = formatFileSize(file.size);
    fileSize.style.fontSize = '12px';
    fileSize.style.color = 'var(--gray)';
    
    const removeBtn = document.createElement('button');
    removeBtn.innerHTML = '<i class="fas fa-times"></i>';
    removeBtn.style.cssText = 'background: none; border: none; color: var(--danger); cursor: pointer;';
    removeBtn.onclick = function() {
      selectedFiles.splice(index, 1);
      fileItem.remove();
    };
    
    fileInfo.appendChild(fileIcon);
    fileInfo.appendChild(fileName);
    fileInfo.appendChild(fileSize);
    fileItem.appendChild(fileInfo);
    fileItem.appendChild(removeBtn);
    fileList.appendChild(fileItem);
  });
}

// 确认上传
document.getElementById('confirm-upload').addEventListener('click', function() {
  if (selectedFiles.length === 0) {
    alert('请选择要上传的文件');
    return;
  }

  // 模拟上传过程
  const uploadBtn = this;
  const originalText = uploadBtn.textContent;
  uploadBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> 上传中...';
  uploadBtn.disabled = true;

  // 模拟上传延迟
  setTimeout(() => {
    // 将文件添加到知识库
    selectedFiles.forEach(file => {
      addFileToKnowledgeBase(file);
    });

    // 重置状态
    uploadBtn.innerHTML = originalText;
    uploadBtn.disabled = false;
    selectedFiles = [];
    document.getElementById('file-list').innerHTML = '';
    closeUploadModal();

    // 显示成功消息
    showUploadSuccess();
  }, 1500);
});

function closeUploadModal() {
  document.getElementById('upload-modal').style.display = 'none';
  selectedFiles = [];
  document.getElementById('file-list').innerHTML = '';
  document.getElementById('file-input').value = '';
}

function getFileIcon(filename) {
  const ext = filename.split('.').pop().toLowerCase();
  const iconMap = {
    'pdf': 'fas fa-file-pdf',
    'doc': 'fas fa-file-word',
    'docx': 'fas fa-file-word',
    'txt': 'fas fa-file-alt',
    'md': 'fas fa-file-alt',
    'jpg': 'fas fa-file-image',
    'png': 'fas fa-file-image',
    'jpeg': 'fas fa-file-image',
    'zip': 'fas fa-file-archive',
    'rar': 'fas fa-file-archive'
  };
  return iconMap[ext] || 'fas fa-file';
}

function formatFileSize(bytes) {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

function addFileToKnowledgeBase(file) {
  // 获取当前知识库中的文档
  const knowledgeBase = JSON.parse(localStorage.getItem('userKnowledgeBase') || '[]');
  
  // 创建新文档对象
  const newDoc = {
    id: Date.now().toString(),
    name: file.name,
    type: file.name.split('.').pop().toLowerCase(),
    icon: getFileIcon(file.name),
    source: '个人上传 • ' + new Date().toLocaleDateString(),
    tags: generateTags(file.name),
    uploadTime: new Date().toISOString(),
    size: file.size
  };
  
  // 添加到知识库
  knowledgeBase.unshift(newDoc);
  localStorage.setItem('userKnowledgeBase', JSON.stringify(knowledgeBase));
}

function generateTags(filename) {
  const tags = [];
  const name = filename.toLowerCase();
  
  // 根据文件名生成相关标签
  if (name.includes('金融') || name.includes('投资') || name.includes('银行')) {
    tags.push('金融学');
  }
  if (name.includes('经济') || name.includes('宏观') || name.includes('微观')) {
    tags.push('经济学');
  }
  if (name.includes('管理') || name.includes('企业') || name.includes('组织')) {
    tags.push('管理学');
  }
  if (name.includes('市场') || name.includes('营销') || name.includes('销售')) {
    tags.push('市场营销');
  }
  if (name.includes('会计') || name.includes('财务') || name.includes('审计')) {
    tags.push('会计学');
  }
  
  // 添加文件类型标签
  const ext = filename.split('.').pop().toLowerCase();
  if (['pdf', 'doc', 'docx'].includes(ext)) {
    tags.push('文档');
  } else if (['jpg', 'png', 'jpeg'].includes(ext)) {
    tags.push('图片');
  }
  
  return tags.slice(0, 3); // 最多返回3个标签
}

function showUploadSuccess() {
  const successMsg = document.createElement('div');
  successMsg.innerHTML = `
    <div style="position: fixed; top: 20px; right: 20px; background: var(--accent); color: white; padding: 15px 20px; border-radius: 5px; box-shadow: var(--shadow); z-index: 1001;">
      <i class="fas fa-check-circle"></i> 文件上传成功！
    </div>
  `;
  document.body.appendChild(successMsg);
  
  setTimeout(() => {
    successMsg.remove();
  }, 3000);
}

// 知识库渲染函数
function renderKnowledgeBase() {
  const container = document.querySelector('.documents-grid');
  if (!container) return;
  
  // 清空容器但保留第一个静态示例（如果需要保留的话）
  container.innerHTML = '';
  
  // 获取用户上传的文档
  const userDocs = JSON.parse(localStorage.getItem('userKnowledgeBase') || '[]');
  
  // 静态示例文档（原有的内容）
  const staticDocs = [
    {
      name: '投资银行学讲义.pdf',
      source: '金融学课程 • 2024-03-15',
      tags: ['估值模型', '公司金融', '并购'],
      icon: 'fas fa-file-pdf'
    },
    {
      name: '宏观经济学笔记.md',
      source: '个人笔记 • 2024-03-10',
      tags: ['货币政策', '经济周期', '通货膨胀'],
      icon: 'fas fa-file-alt'
    },
    {
      name: '新能源汽车行业分析.docx',
      source: '课程作业 • 2024-03-05',
      tags: ['行业研究', '投资分析', '市场趋势'],
      icon: 'fas fa-chart-line'
    },
    {
      name: '公司金融核心概念整理.pdf',
      source: '复习资料 • 2024-02-28',
      tags: ['资本结构', '股利政策', '企业估值'],
      icon: 'fas fa-book'
    }
  ];
  
  // 合并文档（用户上传的在前）
  const allDocs = [...userDocs, ...staticDocs];
  
  // 渲染所有文档
  allDocs.forEach(doc => {
    const docCard = document.createElement('div');
    docCard.className = 'document-card';
    docCard.innerHTML = `
      <div class="doc-header">
        <div class="doc-icon">
          <i class="${doc.icon}"></i>
        </div>
        <div class="doc-title">${doc.name}</div>
      </div>
      <div class="doc-body">
        <div class="doc-meta">
          ${doc.source}
        </div>
        <div class="doc-tags">
          ${doc.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
        </div>
        <div class="doc-actions">
          <button class="btn btn-primary">
            <i class="fas fa-eye"></i>
            预览
          </button>
          <button class="btn btn-outline" onclick="removeDocument('${doc.id}')">
            <i class="fas fa-trash"></i>
            删除
          </button>
        </div>
      </div>
    `;
    container.appendChild(docCard);
  });
}

// 添加删除文档函数
function removeDocument(docId) {
  if (confirm('确定要删除这个文档吗？')) {
    const knowledgeBase = JSON.parse(localStorage.getItem('userKnowledgeBase') || '[]');
    const updatedBase = knowledgeBase.filter(doc => doc.id !== docId);
    localStorage.setItem('userKnowledgeBase', JSON.stringify(updatedBase));
    renderKnowledgeBase(); // 重新渲染
  }
}

