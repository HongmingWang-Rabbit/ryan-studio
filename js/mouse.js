document.addEventListener('DOMContentLoaded', function () {
  // 获取光标元素
  var cursor = document.getElementById('custom-cursor');

  // 监听鼠标移动事件
  document.addEventListener('mousemove', function (e) {
    // 更新光标位置，使圆点中心对准鼠标位置
    cursor.style.left = "".concat(e.clientX, "px");
    cursor.style.top = "".concat(e.clientY, "px");
  });
  
  var topMenuTexts = document.querySelectorAll('.Dexcii_pageadd');
  topMenuTexts.forEach(function (element) {
    element.addEventListener('mouseenter', function () {
      cursor.style.width = '40px'; // 不同的大小
      cursor.style.height = '40px';
      cursor.style.opacity = '1';
      cursor.style.backgroundColor = 'black'; // 不同的颜色
      cursor.style.mixBlendMode = 'normal';
    });
    element.addEventListener('mouseleave', resetCursor);
  });
  

  // 监听鼠标悬停在文本元素上的事件
  var textElements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, li, div, span:not(.icon)');
  textElements.forEach(function (element) {
    element.addEventListener('mouseenter', function () {
	  cursor.style.width = '30px';
	  cursor.style.height = '30px';
	  cursor.style.opacity = '1';
      cursor.style.backgroundColor = 'white';
      cursor.style.color = 'white';
      cursor.style.mixBlendMode = 'difference';
    });
    element.addEventListener('mouseleave', resetCursor);
  });

  // 监听鼠标悬停在可点击元素上的事件
  var clickableElements = document.querySelectorAll('a, button');
  clickableElements.forEach(function (element) {
    element.addEventListener('mouseenter', function () {
      cursor.style.width = '50px';
      cursor.style.height = '50px';
      cursor.style.backgroundColor = 'white';
	  cursor.style.opacity = '1';
      cursor.style.mixBlendMode = 'difference';
    });
    element.addEventListener('mouseleave', resetCursor);
  });

  // 监听鼠标悬停在图片上的事件
  var imageElements = document.querySelectorAll('img, video');
  imageElements.forEach(function (element) {
    element.addEventListener('mouseenter', function () {
      cursor.style.width = '50px';
      cursor.style.height = '50px';
	  cursor.style.opacity = '1';
      cursor.style.backgroundColor = 'white';
      cursor.style.mixBlendMode = 'difference';
    });
    element.addEventListener('mouseleave', resetCursor);
  });

  // 重置光标样式
  function resetCursor() {
    cursor.style.width = '15px';
    cursor.style.height = '15px';
    cursor.style.backgroundColor = 'black';
    cursor.style.mixBlendMode = 'normal';
  }

  // 初始隐藏原生光标（在CSS中已通过cursor: none实现）
  // 防止页面滚动时光标偏移
  var isScrolling = false;
  window.addEventListener('scroll', function () {
    isScrolling = true;
    setTimeout(function () {
      isScrolling = false;
    }, 100);
  });

  // 当页面调整大小时重新定位光标
  window.addEventListener('resize', function () {
    if (!isScrolling) {
      var mouseEvent = new MouseEvent('mousemove', {
        clientX: window.innerWidth / 2,
        clientY: window.innerHeight / 2
      });
      document.dispatchEvent(mouseEvent);
    }
  });
});
