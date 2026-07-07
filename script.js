document.getElementById('alertBtn').addEventListener('click', function() {
      document.getElementById('statusText').textContent = '按钮已点击！这是一个来自 JavaScript 的即时反馈。';
    });
    document.getElementById('sampleForm').addEventListener('submit', function(event) {
      event.preventDefault();
      var name = document.getElementById('nameInput').value.trim();
      document.getElementById('formResult').textContent = name ? '已收到：' + name : '请输入姓名后再提交。';
    });