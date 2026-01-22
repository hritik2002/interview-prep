import { useEffect, useState } from 'react';
import '../styles/Notification.css';

const Notification = ({ id, message, type, onRemove }) => {
  const [isLeaving, setIsLeaving] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLeaving(true);
      setTimeout(() => onRemove(id), 300);
    }, 2700);

    return () => clearTimeout(timer);
  }, [id, onRemove]);

  return (
    <div className={`notification notification-${type} ${isLeaving ? 'leaving' : ''}`}>
      {message}
    </div>
  );
};

const NotificationContainer = ({ notifications, onRemove }) => {
  return (
    <div className="notification-container">
      {notifications.map(notification => (
        <Notification
          key={notification.id}
          {...notification}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};

export default NotificationContainer;

