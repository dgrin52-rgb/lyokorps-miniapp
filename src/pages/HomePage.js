// src/pages/HomePage.js

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { openTelegramLink } from '../telegram';

const MotionLink = motion(Link);

const HomePage = () => {
  const [activeService, setActiveService] = useState(null);
  const navigate = useNavigate();

  // Telegram WebApp (в браузере tg будет undefined, это ок)
  const tg = window.Telegram?.WebApp;
  const tgUser = tg?.initDataUnsafe?.user;

  // твой админский id
  const isAdmin = tgUser?.id === 7318342825;

  const services = [
    {
      icon: '🤖',
      title: 'Чат-боты',
      desc: 'Telegram, WhatsApp, ВКонтакте',
      details:
        'Разработка чат-ботов под продажи, запись клиентов, поддержку и автоматизацию. Сценарии, кнопки, интеграции, аналитика.',
      color: '#ff3333',
    },
    {
      icon: '🎥',
      title: 'Автовебинары',
      desc: 'Продажи 24/7',
      details:
        'Настройка автовебинаров под ключ: платформа, оплаты, доступы, догрев, аналитика. Чтобы система продавала без тебя.',
      color: '#ff5555',
    },
    {
      icon: '🚀',
      title: 'Комплексные запуски',
      desc: 'Онлайн-курсы, марафоны',
      details:
        'Полная техническая часть запуска: лендинг, оплаты, доступы, рассылки, вебинары, интеграции и контроль.',
      color: '#ff7777',
    },
    {
      icon: '💻',
      title: 'Техподдержка',
      desc: 'Абонентское обслуживание',
      details:
        'Постоянная техподдержка проектов: правки, доработки, интеграции, стабильность и быстрые реакции.',
      color: '#ff9999',
    },
  ];

  const openService = (service) => setActiveService(service);
  const closeService = () => setActiveService(null);

  const goToTelegram = (serviceTitle) => {
    const text = `Привет! Хочу консультацию: ${serviceTitle}. Расскажи, стоимость и сроки.`;
    openTelegramLink(`https://t.me/Lyokorps?text=${encodeURIComponent(text)}`);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="home-page"
      style={{
        minHeight: 'calc(100dvh - 70px)',
        background: 'linear-gradient(135deg, #000000 0%, #1a0000 50%, #000000 100%)',
        padding: 'clamp(20px, 5vw, 40px) clamp(12px, 3vw, 20px)',
        textAlign: 'center',
      }}
    >
      {/* Заголовок */}
      <h1
        className="home-page__title"
        style={{
          fontSize: 'clamp(24px, 6vw, 42px)',
          color: '#ff0000',
          textShadow: '0 0 20px #ff0000',
          marginBottom: 'clamp(10px, 2vw, 14px)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 'clamp(8px, 2vw, 12px)',
          flexWrap: 'wrap',
        }}
      >
        <motion.span
          animate={{
            y: [0, -6, -2, -8, 0],
            rotate: [-2, 1.5, -1, 2, -2],
            scaleY: [1, 1.1, 0.95, 1.15, 1],
            filter: [
              'drop-shadow(0 0 6px rgba(255,80,0,0.6))',
              'drop-shadow(0 0 14px rgba(255,120,0,0.9))',
              'drop-shadow(0 0 10px rgba(255,60,0,0.7))',
              'drop-shadow(0 0 18px rgba(255,150,0,1))',
              'drop-shadow(0 0 6px rgba(255,80,0,0.6))',
            ],
          }}
          transition={{
            duration: 2.6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          whileHover={{
            scale: 1.08,
            filter: 'drop-shadow(0 0 22px rgba(255,140,0,1))',
          }}
          whileTap={{
            scale: 0.95,
            filter: 'drop-shadow(0 0 26px rgba(255,170,0,1))',
          }}
          style={{
            display: 'inline-block',
            transformOrigin: '50% 100%',
          }}
          aria-hidden="true"
        >
          🔥
        </motion.span>

        <span>ТЕХНИЧЕСКИЙ СПЕЦИАЛИСТ</span>
      </h1>

      {/* Админка (видна только админу) */}
      {isAdmin && (
        <MotionLink
          to="/admin"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="home-page__admin-btn"
          style={{
            margin: '0 auto clamp(12px, 2vw, 18px)',
            display: 'block',
            background: 'linear-gradient(45deg, #ff00ff, #ff66ff)',
            border: 'none',
            borderRadius: 14,
            padding: 'clamp(10px, 2vw, 12px) clamp(14px, 3vw, 16px)',
            fontWeight: 'bold',
            cursor: 'pointer',
            color: '#000',
            fontSize: 'clamp(13px, 3vw, 14px)',
            boxShadow: '0 0 20px rgba(255,0,255,0.35)',
            minWidth: 'min(240px, 90%)',
            textAlign: 'center',
          }}
          title={`Admin: ${tgUser?.id ?? 'no-user'}`}
        >
          🛠 Админка
        </MotionLink>
      )}

      <p
        className="home-page__subtitle"
        style={{
          fontSize: 'clamp(16px, 4vw, 18px)',
          color: '#ff7777',
          marginBottom: 'clamp(14px, 3vw, 18px)',
        }}
      >
        Автовебинары • Чат-боты • Комплексные запуски
      </p>

      {/* CTA блок */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="home-page__cta"
        style={{
          display: 'flex',
          gap: 'clamp(8px, 2vw, 12px)',
          justifyContent: 'center',
          flexWrap: 'wrap',
          margin: '10px auto clamp(20px, 4vw, 28px)',
          maxWidth: '90%',
        }}
      >
        <button
          onClick={() => goToTelegram('обсуждение проекта')}
          className="home-page__cta-btn--primary"
          style={{
            background: '#ff0000',
            border: 'none',
            borderRadius: 14,
            padding: 'clamp(12px, 3vw, 14px) clamp(16px, 4vw, 18px)',
            fontWeight: 'bold',
            cursor: 'pointer',
            color: '#000',
            fontSize: 'clamp(14px, 3.5vw, 16px)',
            boxShadow: '0 0 20px rgba(255,0,0,0.35)',
            minWidth: 'min(220px, 45%)',
            flex: '1 1 auto',
          }}
        >
          Написать в Telegram
        </button>

        <button
          onClick={() => navigate('/pricelist')}
          className="home-page__cta-btn--secondary"
          style={{
            background: 'transparent',
            border: '1px solid rgba(255,0,0,0.8)',
            borderRadius: 14,
            padding: 'clamp(12px, 3vw, 14px) clamp(16px, 4vw, 18px)',
            fontWeight: 'bold',
            cursor: 'pointer',
            color: '#fff',
            fontSize: 'clamp(14px, 3.5vw, 16px)',
            minWidth: 'min(220px, 45%)',
            flex: '1 1 auto',
          }}
        >
          Узнать стоимость
        </button>
      </motion.div>

      {/* Карточки */}
      <div
        className="home-page__services"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(240px, 90%), 1fr))',
          gap: 'clamp(16px, 4vw, 20px)',
          maxWidth: '100%',
          margin: '0 auto',
          padding: '0 clamp(8px, 2vw, 16px)',
        }}
      >
        {services.map((service, index) => (
          <motion.div
            key={index}
            onClick={() => openService(service)}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.98 }}
            className="home-page__service-card"
            style={{
              background: '#000',
              border: `2px solid ${service.color}`,
              borderRadius: 18,
              padding: 'clamp(16px, 4vw, 24px)',
              cursor: 'pointer',
              minHeight: 'min(200px, 30vh)',
            }}
          >
            <div style={{ fontSize: 'clamp(32px, 8vw, 46px)' }}>{service.icon}</div>
            <h3 style={{ color: service.color, marginTop: 12, fontSize: 'clamp(16px, 4vw, 20px)' }}>{service.title}</h3>
            <p style={{ color: '#ccc', fontSize: 'clamp(12px, 3vw, 14px)', marginTop: 'clamp(6px, 1.5vw, 10px)' }}>{service.desc}</p>
            <div style={{ marginTop: 'clamp(8px, 2vw, 10px)', fontSize: 'clamp(10px, 2.5vw, 12px)', color: '#888' }}>
              Нажми, чтобы подробнее
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom sheet */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeService}
            className="home-page__modal-overlay"
            style={{
              position: 'fixed',
              inset: 0,
              background: 'rgba(0,0,0,0.7)',
              zIndex: 2000,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'flex-end',
              paddingBottom: 'env(safe-area-inset-bottom)',
              padding: 'clamp(10px, 2vw, 20px)',
            }}
          >
            <motion.div
              initial={{ y: 300 }}
              animate={{ y: 0 }}
              exit={{ y: 300 }}
              transition={{ type: 'spring', damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="home-page__modal"
              style={{
                width: '100%',
                maxWidth: 'min(600px, 95vw)',
                background: '#0a0a0a',
                borderRadius: '20px 20px 0 0',
                padding: 'clamp(16px, 4vw, 20px)',
                border: `2px solid ${activeService.color}`,
                borderBottom: 'none',
                maxHeight: '80vh',
                overflowY: 'auto',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 'clamp(8px, 2vw, 12px)', alignItems: 'flex-start' }}>
                <h3 style={{ color: activeService.color, margin: 0, fontSize: 'clamp(16px, 4vw, 20px)' }}>
                  {activeService.icon} {activeService.title}
                </h3>
                <button
                  onClick={closeService}
                  className="home-page__modal-close"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(255,255,255,0.25)',
                    color: 'white',
                    borderRadius: 10,
                    padding: 'clamp(4px, 1.5vw, 6px) clamp(8px, 2vw, 10px)',
                    cursor: 'pointer',
                    fontSize: 'clamp(14px, 3.5vw, 18px)',
                    flexShrink: 0,
                  }}
                >
                  ✕
                </button>
              </div>

              <p style={{ color: '#ddd', margin: 'clamp(10px, 2.5vw, 12px) 0 clamp(14px, 3vw, 18px)', lineHeight: 1.5, fontSize: 'clamp(13px, 3.5vw, 15px)' }}>
                {activeService.details}
              </p>

              <button
                onClick={() => goToTelegram(activeService.title)}
                className="home-page__modal-btn--primary"
                style={{
                  width: '100%',
                  background: activeService.color,
                  border: 'none',
                  borderRadius: 12,
                  padding: 'clamp(12px, 3vw, 14px)',
                  fontWeight: 'bold',
                  cursor: 'pointer',
                  color: '#000',
                  fontSize: 'clamp(14px, 3.5vw, 16px)',
                }}
              >
                Написать в Telegram
              </button>

              <button
                onClick={closeService}
                className="home-page__modal-btn--secondary"
                style={{
                  width: '100%',
                  marginTop: 'clamp(8px, 2vw, 10px)',
                  background: 'transparent',
                  border: '1px solid #555',
                  borderRadius: 12,
                  padding: 'clamp(10px, 2.5vw, 12px)',
                  color: '#fff',
                  cursor: 'pointer',
                  fontSize: 'clamp(13px, 3.5vw, 15px)',
                }}
              >
                Закрыть
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default HomePage;
