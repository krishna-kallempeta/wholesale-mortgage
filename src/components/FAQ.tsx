import { useState } from 'react';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

interface FAQProps {
  items: FAQItem[];
}

export const FAQ = ({ items }: FAQProps) => {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleFAQ = (id: number) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="faq">
      <h2 className="section-title">Frequently Asked Questions</h2>
      <p className="section-subtitle">Find Answers to Common Questions</p>
      <div>
        {items.map((item) => (
          <div key={item.id} className="faq-item">
            <div
              className="faq-question"
              onClick={() => toggleFAQ(item.id)}
            >
              <h3>{item.question}</h3>
              <span
                className={`faq-toggle ${openId === item.id ? 'open' : ''}`}
              >
                +
              </span>
            </div>
            <div
              className={`faq-answer ${openId === item.id ? 'open' : ''}`}
            >
              {item.answer}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
