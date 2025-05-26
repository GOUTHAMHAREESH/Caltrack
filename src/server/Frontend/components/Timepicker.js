import React, { useEffect, useState } from 'react';
import '../Styles/TimePicker.css';

const TimePicker = ({ formattedDate, selectedTime, setSelectedTime }) => {
  const [currentHour, setCurrentHour] = useState(new Date().getHours());
  const [currentMinute, setCurrentMinute] = useState(new Date().getMinutes());
  const [hour, setHour] = useState('');
  const [minute, setMinute] = useState('');
  const [period, setPeriod] = useState('AM');

  const padZero = (num) => (num < 10 ? `0${num}` : `${num}`);

  const isToday = (dateString) => {
    const today = new Date();
    const date = new Date(dateString);
    return (
      date.getDate() === today.getDate() &&
      date.getMonth() === today.getMonth() &&
      date.getFullYear() === today.getFullYear()
    );
  };

  const is24HourFormat = () => {
    const sample = new Date(2024, 5, 15, 13, 0, 0);
    const test = sample.toLocaleTimeString([], { hour: '2-digit', hour12: true });
    return !test.includes('AM') && !test.includes('PM');
  };

  const to12HourParts = (timeString) => {
    let [h, m, period] = timeString.split(/[: ]/);
    h = parseInt(h, 10);
    m = m || '00';
    period = period || (h >= 12 ? 'PM' : 'AM');

    if (h > 12) h = h % 12;
    if (h === 0) h = 12;

    return [padZero(h), padZero(m), period];
  };

  useEffect(() => {
    const [initHour, initMinute, initPeriod] = to12HourParts(selectedTime);
    setHour(initHour);
    setMinute(initMinute);
    setPeriod(initPeriod);
  }, [selectedTime]);

  useEffect(() => {
    const now = new Date();
    const currentH = now.getHours();
    const currentM = now.getMinutes();
    setCurrentHour(currentH);
    setCurrentMinute(currentM);

    if (isToday(formattedDate)) {
      const displayHour = padZero(currentH % 12 || 12);
      const displayMinute = padZero(currentM);
      const displayPeriod = currentH >= 12 ? 'PM' : 'AM';
      setHour(displayHour);
      setMinute(displayMinute);
      setPeriod(displayPeriod);
      setSelectedTime(`${displayHour}:${displayMinute} ${displayPeriod}`);
    }
  }, [formattedDate]);

  const generateHours = () => {
    const hours = [];
    const endHour = 12;
    for (let i = 1; i <= endHour; i++) {
      hours.push(padZero(i));
    }
    return hours;
  };

  const generateMinutes = () => {
    const minutes = [];
    const isNow = isToday(formattedDate);
    const limitMinute = isNow && parseInt(hour) === (currentHour % 12 || 12) && period === (currentHour >= 12 ? 'PM' : 'AM');
    const startMinute = limitMinute ? currentMinute : 0;

    for (let i = startMinute; i < 60; i++) {
      minutes.push(padZero(i));
    }
    return minutes;
  };

  const handleHourChange = (e) => {
    const newHour = e.target.value;
    setHour(newHour);
    setSelectedTime(`${newHour}:${minute} ${period}`);
  };

  const handleMinuteChange = (e) => {
    const newMinute = e.target.value;
    setMinute(newMinute);
    setSelectedTime(`${hour}:${newMinute} ${period}`);
  };

  const handlePeriodChange = (e) => {
    const newPeriod = e.target.value;
    setPeriod(newPeriod);
    setSelectedTime(`${hour}:${minute} ${newPeriod}`);
  };

  return (
    <div className="time-picker-container">
      <select className="time-select" value={hour} onChange={handleHourChange}>
        {generateHours().map((h) => (
          <option key={h} value={h}>{h}</option>
        ))}
      </select>

      <span className="separator">:</span>

      <select className="time-select" value={minute} onChange={handleMinuteChange}>
        {generateMinutes().map((m) => (
          <option key={m} value={m}>{m}</option>
        ))}
      </select>

      <select className="time-select" value={period} onChange={handlePeriodChange}>
        {['AM', 'PM'].map((p) => (
          <option key={p} value={p}>{p}</option>
        ))}
      </select>
    </div>
  );
};

export default TimePicker;
