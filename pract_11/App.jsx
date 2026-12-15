
import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [timers, setTimers] = useState([]);
  const [name, setName] = useState("");
  const [seconds, setSeconds] = useState("");

  // Оновлення таймерів
  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();

      setTimers((prev) =>
        prev.map((timer) => {
          if (!timer.running) return timer;

          const remaining = Math.max(
            0,
            timer.endsAt - now
          );

          if (remaining === 0) {
            return {
              ...timer,
              remaining: 0,
              running: false,
            };
          }

          return {
            ...timer,
            remaining,
          };
        })
      );
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Додавання таймера
  const addTimer = (e) => {
    e.preventDefault();

    const duration = Number(seconds);

    if (!name.trim() || !Number.isInteger(duration) || duration <= 0) {
      alert("Введіть назву та цілу кількість секунд більше нуля!");
      return;
    }

    const newTimer = {
      id: Date.now() + Math.random(),
      name: name.trim(),
      duration: duration * 1000,
      remaining: duration * 1000,
      endsAt: Date.now() + duration * 1000,
      running: true,
    };

    setTimers((prev) => [...prev, newTimer]);

    setName("");
    setSeconds("");
  };

  // Пауза / Продовження
  const toggleTimer = (id) => {
    setTimers((prev) =>
      prev.map((timer) => {
        if (timer.id !== id) return timer;

        if (timer.running) {
          return {
            ...timer,
            remaining: Math.max(0, timer.endsAt - Date.now()),
            running: false,
          };
        }

        if (timer.remaining <= 0) return timer;

        return {
          ...timer,
          endsAt: Date.now() + timer.remaining,
          running: true,
        };
      })
    );
  };

  // Видалення
  const deleteTimer = (id) => {
    setTimers((prev) =>
      prev.filter((timer) => timer.id !== id)
    );
  };

  // Форматування часу
  const formatTime = (milliseconds) => {
    const totalSeconds = Math.ceil(milliseconds / 1000);

    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [
      hours,
      minutes,
      seconds,
    ]
      .map((value) => String(value).padStart(2, "0"))
      .join(":");
  };

  return (
    <div className="app">
      <header className="header">
        <h1>Chronos</h1>
        <p>Твій персональний менеджер часу</p>
      </header>

      <main className="container">

        {/* Форма створення */}
        <section className="create-section">
          <h2>Створити таймер</h2>

          <form onSubmit={addTimer}>
            <div className="form-group">
              <label>Назва таймера</label>
              <input
                type="text"
                placeholder="Наприклад: Робота"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Кількість секунд</label>
              <input
                type="number"
                min="1"
                step="1"
                placeholder="Наприклад: 120"
                value={seconds}
                onChange={(e) => setSeconds(e.target.value)}
                required
              />
            </div>

            <button type="submit" className="add-button">
              + Додати таймер
            </button>
          </form>
        </section>

        {/* Список таймерів */}
        <section className="timers-section">
          <div className="section-heading">
            <h2>Мої таймери</h2>
            <span className="counter">
              {timers.length} таймерів
            </span>
          </div>

          {timers.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">⏱</div>
              <h3>Поки немає таймерів</h3>
              <p>Створи свій перший таймер вище</p>
            </div>
          ) : (
            <div className="timers-grid">
              {timers.map((timer) => {
                const progress =
                  ((timer.duration - timer.remaining) /
                    timer.duration) * 100;

                const finished = timer.remaining <= 0;

                return (
                  <div className="timer-card" key={timer.id}>

                    <div className="timer-top">
                      <h3>{timer.name}</h3>

                      <button
                        className="delete-button"
                        onClick={() => deleteTimer(timer.id)}
                        title="Видалити"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="timer-display">
                      {formatTime(timer.remaining)}
                    </div>

                    <div className="timer-status">
                      {finished
                        ? "✓ Завершено"
                        : timer.running
                        ? "● Працює"
                        : "Ⅱ На паузі"}
                    </div>

                    {/* Progress Bar */}
                    <div className="progress-container">
                      <div
                        className="progress-bar"
                        style={{
                          width: `${Math.min(100, progress)}%`,
                        }}
                      />
                    </div>

                    <div className="progress-info">
                      <span>Прогрес</span>
                      <span>
                        {Math.round(progress)}%
                      </span>
                    </div>

                    <div className="timer-actions">
                      {!finished && (
                        <button
                          className={
                            timer.running
                              ? "pause-button"
                              : "resume-button"
                          }
                          onClick={() => toggleTimer(timer.id)}
                        >
                          {timer.running
                            ? "Ⅱ Пауза"
                            : "▶ Продовжити"}
                        </button>
                      )}

                      {finished && (
                        <button
                          className="finished-button"
                          disabled
                        >
                          Таймер завершено
                        </button>
                      )}
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>

      <footer>
        <p>Chronos © 2026 | Керуй своїм часом</p>
      </footer>
    </div>
  );
}

export default App;