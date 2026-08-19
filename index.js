jQuery(async () => {
    // 1. 创建屏幕中间的动画 UI
    const diceContainer = document.createElement('div');
    diceContainer.id = 'dice-canvas-container';
    document.body.appendChild(diceContainer);

    // 2. 创建右下角的悬浮骰子按钮
    const diceBtn = document.createElement('div');
    diceBtn.id = 'st-floating-dice-btn';
    diceBtn.innerHTML = '🎲'; // 按钮图标
    document.body.appendChild(diceBtn);

    // 3. 核心掷骰子与动画逻辑
    diceBtn.addEventListener('click', () => {
        // 为了跑团代入感，默认设定为 1d100 检定
        const formula = '1d100';

        // 呼出暗红呼吸灯动画
        diceContainer.style.display = 'block';
        diceContainer.innerHTML = `<div class="dice-rolling-text">🎲 命运判定中: ${formula}...</div>`;

        // 暂时禁用按钮，防止连点
        diceBtn.style.pointerEvents = 'none';
        diceBtn.style.opacity = '0.5';

        // 等待 2 秒的动画时间
        setTimeout(() => {
            // 生成 1-100 随机数
            const result = Math.floor(Math.random() * 100) + 1;
            
            // 关闭动画
            diceContainer.style.display = 'none';
            // 恢复按钮
            diceBtn.style.pointerEvents = 'auto';
            diceBtn.style.opacity = '1';

            // 抓取酒馆的聊天输入框
            const textarea = document.getElementById('send_textarea');
            if (textarea) {
                // 拼接你要告诉 AI 的话
                const chatMessage = `（系统提示：玩家进行了 ${formula} 检定，最终掷出：${result}）`;
                
                // 将判定结果追加到输入框里原有文字的后面
                const originalText = textarea.value;
                textarea.value = originalText + (originalText ? '\n' : '') + chatMessage;
                
                // 触发输入框的系统更新事件（酒馆必须要这步才能识别文字变动）
                textarea.dispatchEvent(new Event('input', { bubbles: true }));
                
                // 【提示】如果你希望掷骰子后直接发出去，把下面这行的注释 // 删掉就行
                // document.getElementById('send_but').click();
            }
        }, 2000);
    });
});