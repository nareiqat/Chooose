namespace WorkdayNet
{
    public interface IWorkdayCalendar
    {
        void SetHoliday(DateTime date);
        void SetRecurringHoliday(int month, int day);
        void SetWorkdayStartAndStop(int startHours, int startMinutes, int stopHours, int stopMinutes);
        DateTime GetWorkdayIncrement(DateTime startDate, decimal incrementInWorkdays);
    }

    public class WorkdayCalendar : IWorkdayCalendar
    {
        private HashSet<DateTime> _fixedHolidays = new HashSet<DateTime>();
        private List<(int month, int day)> _recurringHolidays = new List<(int, int)>();

        private TimeSpan _workStart;
        private TimeSpan _workEnd;

        public void SetHoliday(DateTime date)
        {
            _fixedHolidays.Add(date.Date);
        }

        public void SetRecurringHoliday(int month, int day)
        {
            _recurringHolidays.Add((month, day));
        }

        public void SetWorkdayStartAndStop(int startHours, int startMinutes, int stopHours, int stopMinutes)
        {
            _workStart = new TimeSpan(startHours, startMinutes, 0);
            _workEnd = new TimeSpan(stopHours, stopMinutes, 0);
        }

        public DateTime GetWorkdayIncrement(DateTime startDate, decimal incrementInWorkdays)
        {
            // TotalMinutes returns double; cast to decimal to avoid compile error
            // Round to long so != 0 always terminates with fractional increments
            var workdayInMinutes = (decimal)(_workEnd - _workStart).TotalMinutes;
            var totalMinutesToMove = (long)(incrementInWorkdays * workdayInMinutes);

            int direction = Math.Sign(totalMinutesToMove);
            if (direction == 0)
                return startDate;

            startDate = Normalize(startDate, direction);

            while (totalMinutesToMove != 0)
            {
                startDate = startDate.AddMinutes(direction);

                if (IsWorkTime(startDate))
                    totalMinutesToMove -= direction;
            }

            return startDate;
        }

        private bool IsWorkTime(DateTime dt)
        {
            return !IsWeekend(dt) && !IsHoliday(dt) && IsWithinWorkHours(dt);
        }

        private bool IsWeekend(DateTime dt)
        {
            return dt.DayOfWeek == DayOfWeek.Saturday || dt.DayOfWeek == DayOfWeek.Sunday;
        }

        private bool IsHoliday(DateTime dt)
        {
            if (_fixedHolidays.Contains(dt.Date))
                return true;

            foreach (var holiday in _recurringHolidays)
            {
                if (holiday.month == dt.Month && holiday.day == dt.Day)
                    return true;
            }
            return false;
        }

        private bool IsWithinWorkHours(DateTime dt)
        {
            // half-open interval [start, end) — end is exclusive
            return dt.TimeOfDay >= _workStart && dt.TimeOfDay < _workEnd;
        }

        private DateTime Normalize(DateTime dt, int direction)
        {
            while (true)
            {
                if (IsWeekend(dt) || IsHoliday(dt))
                {
                    dt = direction > 0 ? dt.AddDays(1) : dt.AddDays(-1);
                    continue;
                }

                if (dt.TimeOfDay < _workStart)
                {
                    dt = direction > 0 ? dt.Date.Add(_workStart) : MoveToPreviousWorkdayEnd(dt);
                    continue;
                }

                if (dt.TimeOfDay > _workEnd || (direction > 0 && dt.TimeOfDay == _workEnd))
                {
                    dt = direction > 0 ? MoveToNextWorkdayStart(dt) : dt.Date.Add(_workEnd);
                    continue;
                }

                return dt;
            }
        }

        private DateTime MoveToNextWorkdayStart(DateTime dt)
        {
            // advance first to avoid returning the same day when today is already a workday
            dt = dt.AddDays(1);
            while (IsHoliday(dt.Date) || IsWeekend(dt.Date))
                dt = dt.AddDays(1);
            return dt.Date.Add(_workStart);
        }

        private DateTime MoveToPreviousWorkdayEnd(DateTime dt)
        {
            // retreat first — same reasoning as MoveToNextWorkdayStart, mirrored
            dt = dt.AddDays(-1);
            while (IsHoliday(dt.Date) || IsWeekend(dt.Date))
                dt = dt.AddDays(-1);
            return dt.Date.Add(_workEnd);
        }
    }
}
