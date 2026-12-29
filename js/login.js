// 预生成的用户数据（50个用户）
const userAccounts = [
  { username: "zhangwei", password: "zw2024", inviteCode: "EDU001-A1B2-C3D4" },
  { username: "liuming", password: "lm2024", inviteCode: "EDU002-E5F6-G7H8" },
  { username: "wangli", password: "wl2024", inviteCode: "EDU003-I9J0-K1L2" },
  { username: "chenhao", password: "ch2024", inviteCode: "EDU004-M3N4-O5P6" },
  { username: "zhaoyang", password: "zy2024", inviteCode: "EDU005-Q7R8-S9T0" },
  { username: "qianxin", password: "qx2024", inviteCode: "EDU006-U1V2-W3X4" },
  { username: "sunyu", password: "sy2024", inviteCode: "EDU007-Y5Z6-A7B8" },
  { username: "zhoujun", password: "zj2024", inviteCode: "EDU008-C9D0-E1F2" },
  { username: "wufei", password: "wf2024", inviteCode: "EDU009-G3H4-I5J6" },
  { username: "zhenglei", password: "zl2024", inviteCode: "EDU010-K7L8-M9N0" },
  { username: "fengyan", password: "fy2024", inviteCode: "EDU011-O1P2-Q3R4" },
  { username: "chengbo", password: "cb2024", inviteCode: "EDU012-S5T6-U7V8" },
  { username: "caixia", password: "cx2024", inviteCode: "EDU013-W9X0-Y1Z2" },
  { username: "hanbin", password: "hb2024", inviteCode: "EDU014-A3B4-C5D6" },
  { username: "tanglin", password: "tl2024", inviteCode: "EDU015-E7F8-G9H0" },
  { username: "dongqing", password: "dq2024", inviteCode: "EDU016-I1J2-K3L4" },
  { username: "lujie", password: "lj2024", inviteCode: "EDU017-M5N6-O7P8" },
  { username: "kongfan", password: "kf2024", inviteCode: "EDU018-Q9R0-S1T2" },
  { username: "baoshi", password: "bs2024", inviteCode: "EDU019-U3V4-W5X6" },
  { username: "guoting", password: "gt2024", inviteCode: "EDU020-Y7Z8-A9B0" },
  { username: "xiehua", password: "xh2024", inviteCode: "EDU021-C1D2-E3F4" },
  { username: "yuanmin", password: "ym2024", inviteCode: "EDU022-G5H6-I7J8" },
  { username: "pengfei", password: "pf2024", inviteCode: "EDU023-K9L0-M1N2" },
  { username: "jiangtao", password: "jt2024", inviteCode: "EDU024-O3P4-Q5R6" },
  { username: "weijie", password: "wj2024", inviteCode: "EDU025-S7T8-U9V0" },
  { username: "suying", password: "sy2024", inviteCode: "EDU026-W1X2-Y3Z4" },
  { username: "donglei", password: "dl2024", inviteCode: "EDU027-A5B6-C7D8" },
  { username: "fangyuan", password: "fy2024", inviteCode: "EDU028-E9F0-G1H2" },
  { username: "yujie", password: "yj2024", inviteCode: "EDU029-I3J4-K5L6" },
  { username: "shiqiang", password: "sq2024", inviteCode: "EDU030-M7N8-O9P0" },
  { username: "zengwei", password: "zw2024", inviteCode: "EDU031-Q1R2-S3T4" },
  { username: "lixue", password: "lx2024", inviteCode: "EDU032-U5V6-W7X8" },
  { username: "heping", password: "hp2024", inviteCode: "EDU033-Y9Z0-A1B2" },
  { username: "xiaoyu", password: "xy2024", inviteCode: "EDU034-C3D4-E5F6" },
  { username: "yufei", password: "yf2024", inviteCode: "EDU035-G7H8-I9J0" },
  { username: "zhujun", password: "zj2024", inviteCode: "EDU036-K1L2-M3N4" },
  { username: "qinwei", password: "qw2024", inviteCode: "EDU037-O5P6-Q7R8" },
  { username: "youan", password: "ya2024", inviteCode: "EDU038-S9T0-U1V2" },
  { username: "xuxin", password: "xx2024", inviteCode: "EDU039-W3X4-Y5Z6" },
  { username: "shenli", password: "sl2024", inviteCode: "EDU040-A7B8-C9D0" },
  { username: "hanlu", password: "hl2024", inviteCode: "EDU041-E1F2-G3H4" },
  { username: "fanbin", password: "fb2024", inviteCode: "EDU042-I5J6-K7L8" },
  { username: "laiwen", password: "lw2024", inviteCode: "EDU043-M9N0-O1P2" },
  { username: "cuiyong", password: "cy2024", inviteCode: "EDU044-Q3R4-S5T6" },
  { username: "kangmin", password: "km2024", inviteCode: "EDU045-U7V8-W9X0" },
  { username: "zhangli", password: "zl2024", inviteCode: "EDU046-Y1Z2-A3B4" },
  { username: "mengqi", password: "mq2024", inviteCode: "EDU047-C5D6-E7F8" },
  { username: "huangwei", password: "hw2024", inviteCode: "EDU048-G9H0-I1J2" },
  { username: "linjie", password: "lj2024", inviteCode: "EDU049-K3L4-M5N6" },
  { username: "gaoyang", password: "gy2024", inviteCode: "EDU050-O7P8-Q9R0" }
];

// 登录功能
document.addEventListener('DOMContentLoaded', function() {
  // 默认显示登录页面，隐藏主程序
  document.getElementById('login-page').style.display = 'flex';
  document.querySelector('.container').style.display = 'none';

  // 生成邀请码列表
  renderInviteCodes();

  // 登录表单提交
  document.getElementById('login-form').addEventListener('submit', function(e) {
    e.preventDefault();
    handleLogin();
  });

  // 显示邀请码模态框
  document.getElementById('show-codes').addEventListener('click', function(e) {
    e.preventDefault();
    document.getElementById('codes-modal').style.display = 'flex';
  });

  // 关闭模态框
  document.getElementById('close-modal').addEventListener('click', function() {
    document.getElementById('codes-modal').style.display = 'none';
  });

  // 点击模态框外部关闭
  document.getElementById('codes-modal').addEventListener('click', function(e) {
    if (e.target === this) {
      this.style.display = 'none';
    }
  });
});

// 渲染邀请码列表
function renderInviteCodes() {
  const codesList = document.getElementById('codes-list');
  codesList.innerHTML = '';

  userAccounts.forEach(user => {
    const codeItem = document.createElement('div');
    codeItem.className = 'code-item';
    codeItem.innerHTML = `
      <div class="code-info">
        <div class="code-username">${user.username}</div>
        <div class="code-password">密码: ${user.password}</div>
      </div>
      <div class="code-invite">${user.inviteCode}</div>
    `;
    codesList.appendChild(codeItem);
  });
}

// 处理登录
function handleLogin() {
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const inviteCode = document.getElementById('invite-code').value.trim();

  // 清除之前的错误状态
  clearErrors();

  // 验证输入
  if (!username || !password || !inviteCode) {
    showError('请填写所有字段');
    return;
  }

  // 查找匹配的用户
  const user = userAccounts.find(u =>
    u.username === username &&
    u.password === password &&
    u.inviteCode === inviteCode
  );

  if (user) {
    // 登录成功
    loginSuccess(user);
  } else {
    // 登录失败
    showError('账号、密码或邀请码不正确');
  }
}

// 清除错误状态
function clearErrors() {
  const inputs = document.querySelectorAll('.input-with-icon');
  inputs.forEach(input => {
    input.classList.remove('error', 'success');
  });
  const errorMessages = document.querySelectorAll('.error-message');
  errorMessages.forEach(msg => {
    msg.style.display = 'none';
  });
}

// 显示错误信息
function showError(message) {
  const inputs = document.querySelectorAll('.input-with-icon');
  inputs.forEach(input => {
    input.classList.add('error');
  });
  // 创建或显示错误消息
  let errorMsg = document.querySelector('.error-message');
  if (!errorMsg) {
    errorMsg = document.createElement('div');
    errorMsg.className = 'error-message';
    document.getElementById('login-form').appendChild(errorMsg);
  }
  errorMsg.textContent = message;
  errorMsg.style.display = 'block';
}

// 登录成功
function loginSuccess(user) {
  // 显示成功状态
  const inputs = document.querySelectorAll('.input-with-icon');
  inputs.forEach(input => {
    input.classList.remove('error');
    input.classList.add('success');
  });

  // 更新按钮状态
  const loginBtn = document.querySelector('.login-btn');
  const originalText = loginBtn.innerHTML;
  loginBtn.innerHTML = '<i class="fas fa-check"></i> 登录成功';
  loginBtn.style.background = 'var(--accent)';

  // 延迟进入主程序
  setTimeout(() => {
    document.getElementById('login-page').style.display = 'none';
    document.querySelector('.container').style.display = 'flex';
    // 恢复按钮状态（为了下次登录）
    loginBtn.innerHTML = originalText;
    loginBtn.style.background = '';
    // 可以在这里设置用户信息
    console.log(`欢迎 ${user.username} 登录系统`);
  }, 1000);
}

