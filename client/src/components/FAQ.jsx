
import React, { useState } from "react";
import "./FAQ.css";

const questions = [
  {
    question: "What services does webAI Tech Solution provide?",
    answer:
      "We provide web development, AI solutions, software development, digital transformation and technology consulting services."
  },
  {
    question: "How do you start a new project?",
    answer:
      "We first understand your business requirements, discuss your goals and then prepare a suitable project strategy."
  },
  {
    question: "How long does it take to complete a project?",
    answer:
      "The timeline depends on the project's complexity, features and requirements. We share an estimated timeline before development begins."
  },
  {
    question: "Can you build custom software for my business?",
    answer:
      "Yes. We develop customized software solutions based on your business needs, workflow and goals."
  },
  {
    question: "Do you provide support after project delivery?",
    answer:
      "Yes. We provide technical support and assistance after delivery to help keep your digital solution running smoothly."
  }
];


function FAQ(){
  const [activeIndex, setActiveIndex]=useState(null);
  const toggleFAQ =(index) =>{
    if(activeIndex ===index){
      setActiveIndex(null);
    }else{
      setActiveIndex(index);
    }
  };
  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">
        <div className="faq-heaading">
          <span className="faq-label"> GOT QUESTIONS?</span>
          <h2>
            Frequently Asked 
            <br/>
            <span> Questions.</span>
          </h2>
          <p>
            Find answers to common questions about our services, development process and support.
          </p>
        </div>
        <div className="faq-list">
          {questions.map((item,index)=>(
            <div className={`faq-item ${
              activeIndex === index ? "active":""}`} key={index}>
                <button className="faq-question" onClick={()=>toggleFAQ(index)} aria-expanded ={activeIndex===index}>
                  <span>{item.question}</span>
                  <span className="faq-icon">
                    {activeIndex ===index?"-":"+"}
                  </span>
                </button>
                {activeIndex ===index && (
                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>
                )}
              </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default FAQ;