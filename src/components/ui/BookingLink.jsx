import { BOOKING_URL } from '../../config/site';
import { trackEvent } from '../../lib/analytics';

export default function BookingLink({ children, className, onClick, ...props }) {
  const handleClick = (e) => {
    trackEvent('booking_button_clicked');
    onClick?.(e);
  };

  return (
    <a
      href={BOOKING_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
      onClick={handleClick}
      {...props}
    >
      {children}
    </a>
  );
}
