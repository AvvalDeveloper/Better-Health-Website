import { useState } from "react";
import { Link } from "react-router-dom";

const stepsData = [
  {
    title: "Pick a Pricing Plan",
    desc: "Select your preferred session duration and number of sessions.",
    heading: "How Much It Costs",
    subHeading: "Affordable and transparent pricing for your needs.",
    type: "pricing",
  },
  {
    title: "Decide Your Psychologist",
    desc: "Choose a psychologist yourself or let Better Health find the best fit for you.",
    heading: "Choose Your Psychologist",
    subHeading:
      "Select from our experienced mental health professionals or let us match you with the best fit.",
    type: "doctors",
    cards: [
      {
        title: "Choose Yourself",
        description:
          "Browse through our list of qualified psychologists and select based on your preferences.",
        buttonText: "View Psychologists",
      },
      {
        title: "Let Us Match",
        description:
          "Answer a few questions and we'll match you with the most suitable psychologist.",
        buttonText: "Start Matching",
        highlight: "Recommended",
      },
    ],
  },
  {
    title: "Schedule Your Session",
    desc: 'Book a convenient time and date by tapping on "Book Session".',
    heading: "Schedule Your Session",
    subHeading: "Pick a convenient time slot that works best for you.",
    type: "schedule",
  },
  {
    title: "Share Your Concerns",
    desc: "Connect with your psychologist and discuss what's on your mind.",
    heading: "Pre-session Questionnaire",
    subHeading: "Help us understand your concerns better before the session.",
    type: "concerns",
    cards: [
      {
        title: "Personal Information",
        description: "Basic details to help us know you better.",
        buttonText: "Fill Details",
      },
      {
        title: "Health Information",
        description:
          "Information about your mental health history and current concerns.",
        buttonText: "Share Concerns",
        highlight: "Important",
      },
    ],
  },
  {
    title: "Proceed with Payment",
    desc: "Securely confirm your session by completing the payment.",
    heading: "Complete Your Payment",
    subHeading: "Secure payment to confirm your session.",
    type: "payment",
  },
  {
    title: "Start Your Journey",
    desc: "Begin your path towards better mental health and well-being.",
    heading: "Ready to Begin",
    subHeading: "Your session details and next steps.",
    type: "confirmation",
  },
];

// Separate pricing component to keep code organized
const PricingSection = ({
  duration,
  setDuration,
  selectedPack,
  setSelectedPack,
  PRICING,
  onContinue,
}) => {
  return (
    <>
      <div className="text-center mb-4">
        <p className="text-gray-600 font-semibold">
          Select the session time here
        </p>
      </div>
      <div className="flex justify-center mb-10">
        <div className="bg-white rounded-lg p-1 shadow-md inline-flex">
          <button
            onClick={() => setDuration("50")}
            className={`px-8 py-2 rounded-md font-semibold transition-colors ${
              duration === "50"
                ? "bg-[#000080] text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            50 mins
          </button>
          <button
            onClick={() => setDuration("80")}
            className={`px-8 py-2 rounded-md font-semibold transition-colors ${
              duration === "80"
                ? "bg-[#000080] text-white"
                : "text-gray-600 hover:bg-gray-100"
            }`}
          >
            80 mins
          </button>
        </div>
      </div>

      <div className="text-center mb-4">
        <p className="text-gray-600 font-semibold">
          Select the number of sessions
        </p>
      </div>
      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        <div
          onClick={() => setSelectedPack(false)}
          className={`bg-white rounded-xl shadow-lg p-8 text-center flex flex-col items-center justify-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer border-4 ${
            selectedPack === false ? "border-[#ec5228]" : "border-transparent"
          } min-h-[22rem]`}
        >
          <h3 className="text-2xl font-bold text-[#000080] mb-3">
            Single Session
          </h3>
          <p className="text-5xl font-bold text-[#000080] mb-4">
            ₹{PRICING[duration].single}
          </p>
          <p className="text-gray-600 text-sm max-w-xs mx-auto">
            One personalized counselling session with a professional therapist.
            Ideal for focused support, guidance, and mental clarity.
          </p>
        </div>
        <div
          onClick={() => setSelectedPack(true)}
          className={`bg-white rounded-xl shadow-lg p-8 text-center flex flex-col items-center justify-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer border-4 ${
            selectedPack === true ? "border-[#ec5228]" : "border-transparent"
          } relative min-h-[22rem]`}
        >
          <div className="absolute -top-4 bg-[#ec5228] text-white text-sm font-semibold px-4 py-1 rounded-full">
            Best Value
          </div>
          <h3 className="text-2xl font-bold text-[#000080] mb-3">
            3 Sessions Pack
          </h3>
          <p className="text-5xl font-bold text-[#000080] mb-4">
            ₹{PRICING[duration].pack}
          </p>
          <p className="text-gray-600 text-sm max-w-xs mx-auto">
            Three personalized counselling sessions with a professional
            therapist. Perfect for long-term support and deeper progress.
          </p>
        </div>
      </div>
      <div className="flex justify-center mt-12">
        <button
          onClick={onContinue}
          className={`px-12 py-4 rounded-lg font-semibold text-lg transition-all ${
            selectedPack !== null
              ? "bg-[#ec5228] text-white hover:bg-[#d94720]"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
          disabled={selectedPack === null}
        >
          Continue to Next Step
        </button>
      </div>
    </>
  );
};

// Schedule section component
const ScheduleSection = ({ onContinue }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTime, setSelectedTime] = useState(null);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const formatDisplayDate = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    }).format(date);
  };

  const timeSlots = {
    Morning: [
      "9:00 AM",
      "9:30 AM",
      "10:00 AM",
      "10:30 AM",
      "11:00 AM",
      "11:30 AM",
    ],
    Afternoon: [
      "12:00 PM",
      "12:30 PM",
      "1:00 PM",
      "2:00 PM",
      "2:30 PM",
      "3:00 PM",
    ],
    Evening: ["4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM", "6:00 PM", "6:30 PM"],
    Night: ["7:00 PM", "7:30 PM", "8:00 PM", "8:30 PM"],
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const maxDate = new Date();
  maxDate.setDate(today.getDate() + 30);

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const days = new Date(year, month + 1, 0).getDate();
    const firstDay = new Date(year, month, 1).getDay();
    return { days, firstDay };
  };

  const isDateSelectable = (date) => {
    const currentDate = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth(),
      date
    );
    return currentDate >= today && currentDate <= maxDate;
  };

  const isToday = (date) => {
    return (
      date === today.getDate() &&
      currentMonth.getMonth() === today.getMonth() &&
      currentMonth.getFullYear() === today.getFullYear()
    );
  };

  const { days, firstDay } = getDaysInMonth(currentMonth);
  const dates = Array.from({ length: 42 }, (_, i) => {
    const dayNumber = i - firstDay + 1;
    if (dayNumber > 0 && dayNumber <= days) {
      return dayNumber;
    }
    return null;
  });

  const handlePrevMonth = () => {
    const newMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() - 1
    );
    if (newMonth >= today) {
      setCurrentMonth(newMonth);
      setSelectedTime(null);
    }
  };

  const handleNextMonth = () => {
    const newMonth = new Date(
      currentMonth.getFullYear(),
      currentMonth.getMonth() + 1
    );
    const firstOfMonth = new Date(
      newMonth.getFullYear(),
      newMonth.getMonth(),
      1
    );
    if (firstOfMonth <= maxDate) {
      setCurrentMonth(newMonth);
      setSelectedTime(null);
    }
  };

  const formatDate = (date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "long",
      year: "numeric",
    }).format(date);
  };

  const handleDateSelect = (date) => {
    if (isDateSelectable(date)) {
      const newDate = new Date(
        currentMonth.getFullYear(),
        currentMonth.getMonth(),
        date
      );
      setSelectedDate(newDate);
      setSelectedTime(null); // Reset time selection when date changes
    }
  };

  return (
    <>
      {/* Calendar Section */}
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-8 mb-12">
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={handlePrevMonth}
            className="p-2 hover:text-[#ec5228] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={
              currentMonth.getMonth() === today.getMonth() &&
              currentMonth.getFullYear() === today.getFullYear()
            }
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <h3 className="text-2xl font-bold text-[#000080]">
            {formatDate(currentMonth)}
          </h3>
          <button
            onClick={handleNextMonth}
            className="p-2 hover:text-[#ec5228] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentMonth > maxDate}
          >
            <svg
              className="w-6 h-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>

        <div className="grid grid-cols-7 gap-2 mb-4">
          {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
            <div
              key={day}
              className="text-center font-semibold text-[#000080] py-2 text-sm"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-7 gap-2">
          {dates.map((date, index) => {
            const isSelectable = date && isDateSelectable(date);
            const isSelected =
              selectedDate &&
              date === selectedDate.getDate() &&
              currentMonth.getMonth() === selectedDate.getMonth();
            const isTodayDate = date && isToday(date);

            return (
              <div
                key={index}
                onClick={() => date && handleDateSelect(date)}
                className={`
                  relative py-3 text-center rounded-lg transition-all
                  ${!date ? "text-gray-300" : ""}
                  ${
                    !isSelectable
                      ? "text-gray-300 cursor-not-allowed"
                      : "cursor-pointer hover:bg-[#fffae3]"
                  }
                  ${
                    isSelected
                      ? "bg-[#000080] text-white hover:bg-[#000080]"
                      : ""
                  }
                  ${
                    isTodayDate && !isSelected ? "text-[#ec5228] font-bold" : ""
                  }
                `}
              >
                {date}
                {isTodayDate && !isSelected && (
                  <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-[#ec5228] rounded-full"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Time Slots Section */}
      {selectedDate && (
        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-8">
          {/* Selected Date Display */}
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-[#000080]">
              {formatDisplayDate(selectedDate)}
            </h3>
          </div>

          {/* Time Periods Grid */}
          <div className="space-y-8">
            {/* Morning Section */}
            <div className="bg-[#fffae3]/50 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#ec5228]/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#ec5228]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-[#000080]">Morning</h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {timeSlots.Morning.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-lg text-sm font-medium transition-all transform
                      ${
                        selectedTime === time
                          ? "bg-gradient-to-r from-[#000080] to-[#000080]/90 text-white shadow-lg scale-105"
                          : "bg-white text-[#000080] hover:bg-[#fffae3] hover:scale-105"
                      }
                      border border-gray-100 hover:shadow-md
                    `}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Afternoon Section */}
            <div className="bg-[#fffae3]/30 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#ec5228]/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#ec5228]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10 2a8 8 0 100 16 8 8 0 000-16zm0 14a6 6 0 110-12 6 6 0 010 12z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-[#000080]">Afternoon</h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {timeSlots.Afternoon.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-lg text-sm font-medium transition-all transform
                      ${
                        selectedTime === time
                          ? "bg-gradient-to-r from-[#000080] to-[#000080]/90 text-white shadow-lg scale-105"
                          : "bg-white text-[#000080] hover:bg-[#fffae3] hover:scale-105"
                      }
                      border border-gray-100 hover:shadow-md
                    `}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Evening Section */}
            <div className="bg-[#fffae3]/20 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#ec5228]/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#ec5228]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-[#000080]">Evening</h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {timeSlots.Evening.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-lg text-sm font-medium transition-all transform
                      ${
                        selectedTime === time
                          ? "bg-gradient-to-r from-[#000080] to-[#000080]/90 text-white shadow-lg scale-105"
                          : "bg-white text-[#000080] hover:bg-[#fffae3] hover:scale-105"
                      }
                      border border-gray-100 hover:shadow-md
                    `}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            {/* Night Section */}
            <div className="bg-[#fffae3]/10 rounded-xl p-6">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-full bg-[#ec5228]/10 flex items-center justify-center">
                  <svg
                    className="w-6 h-6 text-[#ec5228]"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-[#000080]">Night</h4>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3">
                {timeSlots.Night.map((time) => (
                  <button
                    key={time}
                    onClick={() => setSelectedTime(time)}
                    className={`py-3 px-4 rounded-lg text-sm font-medium transition-all transform
                      ${
                        selectedTime === time
                          ? "bg-gradient-to-r from-[#000080] to-[#000080]/90 text-white shadow-lg scale-105"
                          : "bg-white text-[#000080] hover:bg-[#fffae3] hover:scale-105"
                      }
                      border border-gray-100 hover:shadow-md
                    `}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex justify-center mt-12">
        <button
          onClick={onContinue}
          disabled={!selectedDate || !selectedTime}
          className={`px-12 py-4 rounded-lg font-semibold text-lg transition-all ${
            selectedDate && selectedTime
              ? "bg-[#ec5228] text-white hover:bg-[#d94720]"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
        >
          Continue to Next Step
        </button>
      </div>
    </>
  );
};

// Contact Form Component
const ContactForm = ({ onContinue }) => {
  const [formData, setFormData] = useState({
    fullName: "",
    whatsapp: "",
    email: "",
    city: "",
    concerns: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const isFormValid = () => {
    return (
      formData.fullName &&
      formData.whatsapp &&
      formData.email &&
      formData.city &&
      formData.concerns
    );
  };

  return (
    <div className="max-w-2xl mx-auto">
      <form className="space-y-6">
        <div className="space-y-4">
          <div>
            <label
              htmlFor="fullName"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Full Name
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#000080] focus:border-transparent transition-all outline-none"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label
              htmlFor="whatsapp"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              WhatsApp Number
            </label>
            <input
              type="tel"
              id="whatsapp"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#000080] focus:border-transparent transition-all outline-none"
              placeholder="Enter your WhatsApp number"
            />
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#000080] focus:border-transparent transition-all outline-none"
              placeholder="Enter your email address"
            />
          </div>

          <div>
            <label
              htmlFor="city"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              City
            </label>
            <input
              type="text"
              id="city"
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#000080] focus:border-transparent transition-all outline-none"
              placeholder="Enter your city"
            />
          </div>

          <div>
            <label
              htmlFor="concerns"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Tell your psychologist about your concerns
            </label>
            <textarea
              id="concerns"
              name="concerns"
              value={formData.concerns}
              onChange={handleChange}
              rows={6}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-[#000080] focus:border-transparent transition-all outline-none resize-none"
              placeholder="Share your concerns with us..."
            />
          </div>
        </div>

        <div className="flex justify-center mt-8">
          <button
            type="button"
            onClick={onContinue}
            disabled={!isFormValid()}
            className={`px-12 py-4 rounded-lg font-semibold text-lg transition-all ${
              isFormValid()
                ? "bg-[#ec5228] text-white hover:bg-[#d94720]"
                : "bg-gray-200 text-gray-500 cursor-not-allowed"
            }`}
          >
            Continue to Next Step
          </button>
        </div>
      </form>
    </div>
  );
};

const psychologistsList = [
  {
    name: "Dr. Ravi Soni",
    title: "Dr. S",
    designation: "MBBS, MD (Psychiatry)",
    specialization:
      "An experienced psychiatrist dedicated to providing compassionate and evidence-based mental healthcare.",
  },
  {
    name: "Ms. Riya Jain",
    title: "Ms. J",
    designation: "Clinical Psychologist",
    specialization:
      "A skilled clinical psychologist specializing in therapy and counseling for various mental health concerns.",
  },
  {
    name: "Dr. Anjali Mehta",
    title: "Dr. A",
    designation: "Counseling Psychologist",
    specialization:
      "Specializes in cognitive-behavioral therapy (CBT) and mindfulness practices for anxiety and depression.",
  },
  {
    name: "Mr. Vikram Singh",
    title: "Mr. V",
    designation: "Licensed Professional",
    specialization:
      "Focuses on relationship counseling and helping individuals navigate life transitions effectively.",
  },
  {
    name: "Ms. Priya Desai",
    title: "Ms. P",
    designation: "Child Psychologist",
    specialization:
      "Expert in addressing behavioral and emotional challenges in children and adolescents.",
  },
  {
    name: "Dr. Karan Sharma",
    title: "Dr. K",
    designation: "Clinical Psychologist",
    specialization:
      "Provides support for trauma recovery and PTSD using evidence-based therapeutic approaches.",
  },
  {
    name: "Ms. Neha Gupta",
    title: "Ms. N",
    designation: "Marriage & Family Therapist",
    specialization:
      "Helps couples and families improve communication and resolve conflicts constructively.",
  },
  {
    name: "Mr. Rohan Patel",
    title: "Mr. R",
    designation: "Addiction Counselor",
    specialization:
      "Offers guidance and support for individuals seeking recovery from substance abuse.",
  },
];

// Generic card component for other steps
const StepCards = ({ cards, onContinue }) => {
  const [selectedCard, setSelectedCard] = useState(null);
  const [selectedPsychologist, setSelectedPsychologist] = useState(null);
  const [showPsychologists, setShowPsychologists] = useState(false);

  const handleCardClick = (idx) => {
    setSelectedCard(idx);
    if (idx === 0) {
      // "Choose Yourself" option
      setShowPsychologists(true);
    } else {
      setShowPsychologists(false);
      setSelectedPsychologist(null);
    }
  };

  return (
    <>
      <div className="grid md:grid-cols-2 gap-10 max-w-4xl mx-auto">
        {cards.map((card, idx) => (
          <div
            key={idx}
            onClick={() => handleCardClick(idx)}
            className={`bg-white rounded-xl shadow-lg p-8 text-center flex flex-col items-center justify-center transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer relative min-h-[22rem] border-4 ${
              selectedCard === idx ? "border-[#ec5228]" : "border-transparent"
            }`}
          >
            {card.highlight && (
              <div className="absolute -top-4 bg-[#ec5228] text-white text-sm font-semibold px-4 py-1 rounded-full">
                {card.highlight}
              </div>
            )}
            <h3 className="text-2xl font-bold text-[#000080] mb-3">
              {card.title}
            </h3>
            <p className="text-gray-600 text-sm max-w-xs mx-auto">
              {card.description}
            </p>
          </div>
        ))}
      </div>

      {showPsychologists && (
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-[#000080] text-center mb-8">
            Choose Your Psychologist
          </h3>
          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {psychologistsList.map((psych, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedPsychologist(idx)}
                className={`bg-white rounded-xl shadow-lg p-6 text-center flex flex-col items-center justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer border-2 ${
                  selectedPsychologist === idx
                    ? "border-[#ec5228]"
                    : "border-transparent"
                } min-h-[20rem]`}
              >
                <div className="w-20 h-20 bg-[#fffae3] rounded-full mb-4 flex items-center justify-center">
                  <span className="text-xl font-bold text-[#000080]">
                    {psych.title}
                  </span>
                </div>
                <div>
                  <h4 className="text-lg font-bold text-[#000080] mb-2">
                    {psych.name}
                  </h4>
                  <p className="text-[#ec5228] font-semibold text-sm mb-2">
                    {psych.designation}
                  </p>
                  <p className="text-gray-600 text-sm">
                    {psych.specialization}
                  </p>
                </div>
                <button className="mt-4 px-4 py-2 text-sm font-semibold text-[#000080] hover:text-[#ec5228] transition-colors">
                  View Profile
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex justify-center mt-12">
        <button
          onClick={onContinue}
          disabled={
            selectedCard === null ||
            (selectedCard === 0 && selectedPsychologist === null)
          }
          className={`px-12 py-4 rounded-lg font-semibold text-lg transition-all ${
            selectedCard !== null &&
            (selectedCard !== 0 || selectedPsychologist !== null)
              ? "bg-[#ec5228] text-white hover:bg-[#d94720]"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
        >
          Continue to Next Step
        </button>
      </div>
    </>
  );
};

export default function MentalHealth() {
  const [currentStep, setCurrentStep] = useState(0);
  const [duration, setDuration] = useState("50");
  const [selectedPack, setSelectedPack] = useState(null);

  const PRICING = {
    50: { single: 1250, pack: 3000 },
    80: { single: 1750, pack: 4500 },
  };

  const handleGoBack = () => {
    setCurrentStep(currentStep - 1);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-[#fffae3] overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-12">
            <div className="flex-1 text-center md:text-left">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#000080] leading-tight mb-6">
                Mental Health <br />
                <span className="text-[#ec5228]">Counselling</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-700 mb-8 max-w-lg mx-auto md:mx-0">
                Get professional help from licensed therapists. Start your
                journey towards better mental health with our expert counselors.
              </p>
              <Link
                to="#steps"
                className="inline-flex items-center px-8 py-4 text-lg font-semibold text-white bg-[#ec5228] rounded-lg hover:bg-[#d94720] transition-colors duration-300"
              >
                Book Consultation
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 ml-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z"
                    clipRule="evenodd"
                  />
                </svg>
              </Link>
            </div>
            <div className="flex-1 relative">
              <img
                src="/mental-health-consultation.png"
                alt="Mental Health Consultation"
                className="w-full max-w-xl mx-auto rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 border-8 border-[#000080]/10 rounded-2xl translate-x-4 translate-y-4 -z-10"></div>
            </div>
          </div>
        </div>

        {/* Background Decorative Elements */}
        <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-[#ec5228]/5 rounded-full blur-3xl -z-10 transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-[#000080]/5 rounded-full blur-3xl -z-10 transform -translate-x-1/4 translate-y-1/4"></div>
      </section>

      {/* Steps to Register Section */}
      <section
        id="steps"
        className="py-2 bg-white sticky top-[90px] z-30"
        style={{ boxShadow: "0 8px 32px 0 rgba(0,0,0,0.07)" }}
      >
        <div className="max-w-5xl mx-auto px-8 sm:px-12 py-4">
          <div className="relative">
            {/* Progress Bar Background */}
            <div className="absolute top-4 left-0 w-full h-0.5 bg-gray-300 -translate-y-1/2"></div>
            {/* Progress Bar Foreground */}
            <div
              className="absolute top-4 left-0 h-1 bg-[#000080] -translate-y-1/2 transition-all duration-500"
              style={{
                width: `${(currentStep / (stepsData.length - 1)) * 100}%`,
              }}
            ></div>

            <div className="relative flex justify-between">
              {stepsData.map((step, idx) => {
                const isActive = idx === currentStep;
                const isCompleted = idx < currentStep;
                return (
                  <div
                    key={idx}
                    className="flex flex-col items-center text-center z-10 bg-white px-1"
                  >
                    <div
                      className={`w-8 h-8 flex items-center justify-center rounded-full border-2 font-bold text-lg mb-2 transition-all duration-500
                        ${
                          isActive || isCompleted
                            ? "bg-[#000080] border-[#000080] text-white"
                            : "bg-white border-[#000080] text-[#000080]"
                        }
                      `}
                    >
                      {idx + 1}
                    </div>
                    <p
                      className={`font-semibold text-xs transition-colors duration-300 max-w-[100px]
                        ${
                          isActive || isCompleted
                            ? "text-[#000080]"
                            : "text-gray-500"
                        }
                      `}
                    >
                      {step.title}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Content Section Based on Current Step */}
      <section className="py-16 md:py-24 bg-[#fffae3]">
        <div className="container mx-auto px-6">
          {currentStep > 0 && currentStep < 5 && (
            <div className="mb-8">
              <button
                onClick={handleGoBack}
                className="flex items-center text-[#000080] hover:text-[#ec5228] transition-colors"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 mr-2"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.707 14.707a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l2.293 2.293a1 1 0 010 1.414z"
                    clipRule="evenodd"
                  />
                </svg>
                Go Back
              </button>
            </div>
          )}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-sans font-bold text-[#000080]">
              {stepsData[currentStep].heading}
            </h2>
            <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
              {stepsData[currentStep].desc}
            </p>
          </div>

          {/* Render different content based on step type */}
          {stepsData[currentStep].type === "pricing" && (
            <PricingSection
              duration={duration}
              setDuration={setDuration}
              selectedPack={selectedPack}
              setSelectedPack={setSelectedPack}
              PRICING={PRICING}
              onContinue={() => setCurrentStep(currentStep + 1)}
            />
          )}

          {stepsData[currentStep].type === "schedule" && (
            <ScheduleSection
              onContinue={() => setCurrentStep(currentStep + 1)}
            />
          )}

          {stepsData[currentStep].type === "concerns" && (
            <ContactForm onContinue={() => setCurrentStep(currentStep + 1)} />
          )}

          {stepsData[currentStep].type !== "pricing" &&
            stepsData[currentStep].type !== "schedule" &&
            stepsData[currentStep].type !== "concerns" &&
            stepsData[currentStep].cards && (
              <StepCards
                cards={stepsData[currentStep].cards}
                onContinue={() => setCurrentStep(currentStep + 1)}
              />
            )}
        </div>
      </section>
    </div>
  );
}
