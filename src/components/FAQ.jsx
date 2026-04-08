import { useState } from 'react';

const faqData = [
  {
    question: "什么是 Git Worktree？它与普通分支有什么区别？",
    answer: "Git Worktree 允许你在同一个本地仓库中同时检出多个不同的分支，分布在不同的物理目录中。无需频繁地使用 git stash 或来回切换分支，非常适合并行开发或同时修复不同版本的 bug。"
  },
  {
    question: "如何在项目中管理多个连续依赖的 Feature 分支？",
    answer: "当有连续依赖时，可以通过指定基于前一个分支来创建新的 Worktree。在开发过程中，上游分支的变更可以通过 rebase 或 merge 及时同步到下游分支，保持代码一致性。"
  },
  {
    question: "前端开发中为什么要强调组件解耦？",
    answer: "解耦可以降低代码之间的互相影响，使得组件更容易复用和独立测试。在大型项目中，这不仅方便团队并行开发同一个项目，也简化了日后的代码维护和重构工作。"
  },
  {
    question: "这个项目的技术架构是什么？",
    answer: "本项目使用 React 作为底层视图框架，并结合 Vite 进行极速构建，样式方面主要依赖纯 CSS 变量和全局类名搭建的设计系统，以保证极高的性能和良好的可维护性。"
  },
  {
    question: "如果没有合并主题设计分支，FAQ 组件会受影响吗？",
    answer: "不会。我们在组件设计时使用了标准的 CSS 变量（如 --color-bg, --color-text），即使相关的主题分支暂未合并，也会使用默认硬编码或 fallback 样式，保证页面渲染完整可用。"
  },
  {
    question: "手风琴动画为什么不使用 JS 而是 CSS max-height？",
    answer: "使用 CSS max-height 配合 transition 能利用浏览器的硬件加速，避免在 JS 中进行繁琐的高度计算，使得动画表现平滑且代码更简洁无依赖。"
  }
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="container">
        <div className="section-header">
          <span className="section-header__badge">FAQs</span>
          <h2 className="section-header__title">常见问题</h2>
          <p className="section-header__desc">
            了解有关 Git Worktree 协作与前端开发工作流的常见疑问。
          </p>
        </div>
        <div className="faq-list">
          {faqData.map((item, index) => {
            const isActive = activeIndex === index;
            return (
              <div 
                key={index} 
                className={`faq-item ${isActive ? 'faq-item--active' : ''}`}
              >
                <button 
                  className="faq-item__header"
                  onClick={() => toggleAccordion(index)}
                  aria-expanded={isActive}
                >
                  <span className="faq-item__title">{item.question}</span>
                  <span className={`faq-item__icon ${isActive ? 'faq-item__icon--active' : ''}`}>
                    ▼
                  </span>
                </button>
                <div 
                  className={`faq-item__content-wrapper ${isActive ? 'faq-item__content-wrapper--active' : ''}`}
                >
                  <div className="faq-item__content">
                    {item.answer}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
