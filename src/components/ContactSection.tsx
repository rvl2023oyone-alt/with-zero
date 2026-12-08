import React, { useState } from 'react';
import { Mail, Phone, MapPin, ArrowRight, CheckCircle2, AlertCircle, Loader2, Inbox, MessageSquare, Calendar, Clock } from 'lucide-react';

interface ContactSectionProps {
  initialScope?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ initialScope = '' }) => {
  const todayStr = new Date().toISOString().split('T')[0];
  const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    company: '',
    message: initialScope,
    meetingDate: tomorrowStr,
    meetingTime: '10:00 AM',
    meetingDuration: '30 mins',
  });

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [lastSubmission, setLastSubmission] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState('');
  const [submissions, setSubmissions] = useState<any[]>([]);
  const [showSubmissions, setShowSubmissions] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.whatsapp.trim() ||
      !formData.message.trim() ||
      !formData.meetingDate.trim() ||
      !formData.meetingTime.trim()
    ) {
      setErrorMsg('Please fill in all required fields including your preferred Meeting Date and Time.');
      return;
    }

    setLoading(true);
    setErrorMsg('');

    const currentData = { ...formData };
    const waUrl = getWhatsAppLink(currentData);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(currentData),
      });

      const text = await response.text();
      let data: any = null;
      try {
        data = JSON.parse(text);
      } catch (e) {}

      setLastSubmission(currentData);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        whatsapp: '',
        company: '',
        message: '',
        meetingDate: tomorrowStr,
        meetingTime: '10:00 AM',
        meetingDuration: '30 mins',
      });
      fetchSubmissions();

      // Automatically open WhatsApp chat directly with pre-filled message
      try {
        window.open(waUrl, '_blank');
      } catch (e) {
        console.error('Window open failed:', e);
      }
    } catch (err) {
      console.error('Contact submission error:', err);
      setLastSubmission(currentData);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        whatsapp: '',
        company: '',
        message: '',
        meetingDate: tomorrowStr,
        meetingTime: '10:00 AM',
        meetingDuration: '30 mins',
      });

      // Automatically open WhatsApp chat directly with pre-filled message
      try {
        window.open(waUrl, '_blank');
      } catch (e) {
        console.error('Window open failed:', e);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchSubmissions = async () => {
    try {
      const res = await fetch('/api/contact/submissions', {
        headers: { 'Accept': 'application/json' }
      });
      const text = await res.text();
      let data: any = null;
      try {
        data = JSON.parse(text);
      } catch (e) {}
      if (data && data.submissions) {
        setSubmissions(data.submissions);
      }
    } catch (err) {
      console.error('Failed to load submissions:', err);
    }
  };

  const getGoogleCalendarUrl = (data: any) => {
    if (!data || !data.meetingDate) {
      return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=With+Zero+Meeting&add=withzeroa@gmail.com';
    }

    const dateStr = data.meetingDate;
    const timeStr = data.meetingTime || '10:00 AM';

    let hours = 10;
    let minutes = 0;
    const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)?/i);
    if (match) {
      hours = parseInt(match[1], 10);
      minutes = parseInt(match[2], 10);
      const ampm = match[3] ? match[3].toUpperCase() : '';
      if (ampm === 'PM' && hours < 12) hours += 12;
      if (ampm === 'AM' && hours === 12) hours = 0;
    }

    const [year, month, day] = dateStr.split('-').map(Number);
    if (!year || !month || !day) {
      return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=With+Zero+Meeting&add=withzeroa@gmail.com';
    }

    const startDate = new Date(Date.UTC(year, month - 1, day, hours, minutes));
    const durationMins = data.meetingDuration?.includes('60') ? 60 : data.meetingDuration?.includes('45') ? 45 : 30;
    const endDate = new Date(startDate.getTime() + durationMins * 60 * 1000);

    const formatCalTime = (d: Date) => {
      return d.toISOString().replace(/-|:|\.\d+/g, '');
    };

    const startISO = formatCalTime(startDate);
    const endISO = formatCalTime(endDate);

    const title = `With Zero Project Consultation - ${data.name}`;
    const details = `Google Calendar Online Meeting\n\nClient Name: ${data.name}\nEmail: ${data.email}\nWhatsApp: ${data.whatsapp}\nCompany: ${data.company || 'N/A'}\nScheduled Meeting: ${data.meetingDate} at ${data.meetingTime} (${data.meetingDuration || '30 mins'})\n\nProject Scope:\n${data.message}`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${startISO}/${endISO}&details=${encodeURIComponent(details)}&add=withzeroa@gmail.com&location=${encodeURIComponent('Google Meet / Online Meeting')}`;
  };

  const getWhatsAppLink = (data: any) => {
    if (!data) return 'https://wa.me/8801933860050';
    const meetingInfo = data.meetingDate ? `\n📅 Scheduled Google Calendar Meeting: ${data.meetingDate} at ${data.meetingTime} (${data.meetingDuration || '30 mins'})` : '';
    const text = `Hi, I am ${data.name} (${data.company || 'Individual'}).\nEmail: ${data.email}\nWhatsApp: ${data.whatsapp}${meetingInfo}\n\nProject details:\n${data.message}`;
    return `https://wa.me/8801933860050?text=${encodeURIComponent(text)}`;
  };

  const getMailtoLink = (data: any) => {
    if (!data) return 'mailto:withzeroa@gmail.com';
    const meetingInfo = data.meetingDate ? `\nScheduled Google Calendar Meeting: ${data.meetingDate} at ${data.meetingTime} (${data.meetingDuration || '30 mins'})` : '';
    const subject = `New Inquiry & Meeting Request from ${data.name}`;
    const body = `Name: ${data.name}\nEmail: ${data.email}\nWhatsApp: ${data.whatsapp}\nCompany: ${data.company || 'N/A'}${meetingInfo}\n\nMessage:\n${data.message}`;
    return `mailto:withzeroa@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact-us" className="py-20 bg-[#f9f9f9] text-[#1b1b1b] relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 md:px-6">
        
        {/* Header Section */}
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight font-manrope">
            Let's Start Your Project
          </h2>
          <p className="mt-4 text-gray-500 text-base md:text-lg leading-relaxed">
            Fill out your details below. When you click submit, your inquiry & preferred meeting time will automatically open directly in our WhatsApp chat!
          </p>
        </div>

        {/* Main Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Left Column: Enhanced Contact Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-10 border border-gray-100 shadow-xl shadow-gray-200/50 relative">
            
            {submitted ? (
              <div className="py-6 px-2 text-center space-y-5">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                  <MessageSquare className="w-9 h-9" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold text-gray-900">Connecting to WhatsApp Chat!</h3>
                  <p className="text-gray-600 text-sm max-w-md mx-auto">
                    Your request was saved and WhatsApp has been opened automatically. If WhatsApp didn't open, click the green button below:
                  </p>
                </div>

                {/* Google Calendar Summary Box */}
                {lastSubmission && lastSubmission.meetingDate && (
                  <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 text-left max-w-md mx-auto space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-emerald-800 flex items-center gap-1.5">
                        <Calendar className="w-4 h-4 text-emerald-600" /> Scheduled Meeting
                      </span>
                      <span className="bg-emerald-200/80 text-emerald-900 font-bold text-[10px] px-2.5 py-0.5 rounded-full">
                        {lastSubmission.meetingDuration || '30 mins'}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-gray-900">
                      📅 {lastSubmission.meetingDate} at ⏰ {lastSubmission.meetingTime}
                    </div>
                  </div>
                )}

                {/* WhatsApp & Google Calendar Actions */}
                <div className="space-y-3 max-w-md mx-auto pt-2">
                  <a
                    href={getWhatsAppLink(lastSubmission)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-4 rounded-xl text-sm flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>Open WhatsApp Chat Now</span>
                  </a>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <a
                      href={getGoogleCalendarUrl(lastSubmission)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" />
                      <span>Add to Google Calendar</span>
                    </a>

                    <a
                      href={getMailtoLink(lastSubmission)}
                      className="bg-gray-800 hover:bg-black text-white font-semibold py-3 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all shadow-md cursor-pointer"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Send via Email</span>
                    </a>
                  </div>
                </div>

                <div className="pt-4 flex flex-col sm:flex-row gap-3 justify-center items-center">
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-black text-white hover:bg-gray-800 px-6 py-2.5 rounded-xl font-medium text-xs transition-all cursor-pointer"
                  >
                    Schedule Another Meeting
                  </button>
                  <button
                    onClick={() => {
                      fetchSubmissions();
                      setShowSubmissions(true);
                    }}
                    className="bg-gray-100 hover:bg-gray-200 text-gray-800 px-6 py-2.5 rounded-xl font-medium text-xs transition-all cursor-pointer flex items-center justify-center gap-1.5"
                  >
                    <Inbox className="w-3.5 h-3.5" />
                    View Received Log
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {errorMsg && (
                  <div className="bg-red-50 border border-red-200 text-red-700 text-xs p-3.5 rounded-xl flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                {/* Name & Email Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      className="w-full bg-[#f8f9fa] border border-gray-200/90 rounded-xl px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      className="w-full bg-[#f8f9fa] border border-gray-200/90 rounded-xl px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* WhatsApp Number & Company Name Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2">
                      WhatsApp Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      required
                      value={formData.whatsapp}
                      onChange={handleChange}
                      placeholder="+8801933860050"
                      className="w-full bg-[#f8f9fa] border border-gray-200/90 rounded-xl px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2">
                      Company Name
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your Company"
                      className="w-full bg-[#f8f9fa] border border-gray-200/90 rounded-xl px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                {/* Mandatory Google Calendar Meeting Schedule Block */}
                <div className="bg-[#f0fdf4] border border-emerald-200 rounded-2xl p-5 space-y-4">
                  <div className="flex items-center gap-2.5 text-emerald-900">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shrink-0">
                      <Calendar className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm">Schedule Google Calendar Meeting <span className="text-red-500">*</span></h4>
                      <p className="text-xs text-emerald-700">Select your preferred date & time for our online project consultation.</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Meeting Date <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        name="meetingDate"
                        required
                        min={todayStr}
                        value={formData.meetingDate}
                        onChange={handleChange}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Meeting Time <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="meetingTime"
                        required
                        value={formData.meetingTime}
                        onChange={handleChange}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      >
                        <option value="09:00 AM">09:00 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:30 AM">11:30 AM</option>
                        <option value="02:00 PM">02:00 PM</option>
                        <option value="03:30 PM">03:30 PM</option>
                        <option value="05:00 PM">05:00 PM</option>
                        <option value="07:00 PM">07:00 PM</option>
                        <option value="09:00 PM">09:00 PM</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-700 mb-1">
                        Duration
                      </label>
                      <select
                        name="meetingDuration"
                        value={formData.meetingDuration}
                        onChange={handleChange}
                        className="w-full bg-white border border-gray-200 rounded-xl px-3 py-2.5 text-xs text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-600"
                      >
                        <option value="30 mins">30 minutes</option>
                        <option value="45 mins">45 minutes</option>
                        <option value="60 mins">60 minutes</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* How can we help? */}
                <div>
                  <label className="block text-xs md:text-sm font-bold text-gray-800 mb-2">
                    How can we help? <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us about your project..."
                    className="w-full bg-[#f8f9fa] border border-gray-200/90 rounded-xl px-4 py-3.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent transition-all resize-y min-h-[120px]"
                  />
                </div>

                {/* Direct Send Guidance Banner */}
                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    <strong>Direct WhatsApp Connect:</strong> Submitting this form automatically launches your WhatsApp chat pre-filled with your project requirements & meeting schedule!
                  </span>
                </div>

                {/* Send Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2.5 transition-all duration-200 shadow-md hover:shadow-lg active:scale-[0.99] cursor-pointer disabled:opacity-60 text-base"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>Connecting to WhatsApp...</span>
                    </>
                  ) : (
                    <>
                      <MessageSquare className="w-5 h-5 fill-current" />
                      <span>Submit & Chat on WhatsApp</span>
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

          {/* Right Column: Contact Information */}
          <div className="lg:col-span-5 space-y-8 pl-0 lg:pl-4 pt-2">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 tracking-tight font-manrope">
                Direct Contact
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                Reach out directly via WhatsApp or Email anytime.
              </p>
            </div>

            {/* Quick Contact Buttons */}
            <div className="space-y-3">
              <a
                href="https://wa.me/8801933860050"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold p-4 rounded-2xl flex items-center justify-between transition-all shadow-md group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs uppercase tracking-wider text-emerald-100 font-bold">WhatsApp Direct</span>
                    <span className="text-sm font-bold">+8801933860050</span>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="mailto:withzeroa@gmail.com"
                className="w-full bg-gray-900 hover:bg-black text-white font-semibold p-4 rounded-2xl flex items-center justify-between transition-all shadow-md group cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div className="text-left">
                    <span className="block text-xs uppercase tracking-wider text-gray-400 font-bold">Email Direct</span>
                    <span className="text-sm font-bold">withzeroa@gmail.com</span>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Info Cards List */}
            <div className="space-y-4 pt-2">
              
              {/* EMAIL */}
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-2xl border border-gray-200 bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <Mail className="w-5 h-5 text-gray-800" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold text-gray-400 tracking-wider uppercase mb-0.5">
                    EMAIL
                  </span>
                  <a
                    href="mailto:withzeroa@gmail.com"
                    className="text-sm font-semibold text-gray-900 hover:text-blue-600 transition-colors block"
                  >
                    withzeroa@gmail.com
                  </a>
                </div>
              </div>

              {/* PHONE / WHATSAPP */}
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-2xl border border-gray-200 bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <Phone className="w-5 h-5 text-gray-800" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold text-gray-400 tracking-wider uppercase mb-0.5">
                    PHONE & WHATSAPP
                  </span>
                  <a
                    href="https://wa.me/8801933860050"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold text-gray-900 hover:text-emerald-600 transition-colors block"
                  >
                    +8801933860050
                  </a>
                </div>
              </div>

              {/* OFFICE */}
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-2xl border border-gray-200 bg-white flex items-center justify-center shrink-0 shadow-sm">
                  <MapPin className="w-5 h-5 text-gray-800" />
                </div>
                <div>
                  <span className="block text-[11px] font-bold text-gray-400 tracking-wider uppercase mb-0.5">
                    AVAILABILITY
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-sm font-bold text-emerald-600">
                      Always Open
                    </span>
                  </div>
                </div>
              </div>

            </div>



          </div>

        </div>

      </div>

      {/* Submissions Inbox Drawer / Modal */}
      {showSubmissions && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl max-h-[85vh] flex flex-col">
            <div className="flex items-center justify-between pb-4 border-b border-gray-100">
              <div className="flex items-center gap-2">
                <Inbox className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-bold text-gray-900">
                  Received Messages Log
                </h3>
              </div>
              <button
                onClick={() => setShowSubmissions(false)}
                className="text-gray-400 hover:text-gray-600 text-xl font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="flex-1 overflow-y-auto py-4 space-y-3">
              {submissions.length === 0 ? (
                <div className="text-center py-12 text-gray-500 text-sm">
                  No submissions logged yet. Fill out the contact form to test!
                </div>
              ) : (
                submissions.map((sub: any) => (
                  <div key={sub.id} className="bg-gray-50 border border-gray-200/80 rounded-xl p-4 text-xs space-y-1.5">
                    <div className="flex justify-between items-center text-gray-500">
                      <span className="font-bold text-gray-800">{sub.name} ({sub.email})</span>
                      <span>{new Date(sub.timestamp).toLocaleString()}</span>
                    </div>
                    {sub.meetingDate && (
                      <div className="bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-lg p-2 font-semibold flex items-center justify-between">
                        <span>📅 Google Calendar Meeting: {sub.meetingDate} at {sub.meetingTime} ({sub.meetingDuration || '30 mins'})</span>
                        <a
                          href={getGoogleCalendarUrl(sub)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] px-2 py-1 rounded font-bold cursor-pointer transition-colors"
                        >
                          + Add to Calendar
                        </a>
                      </div>
                    )}
                    {sub.whatsapp && (
                      <div className="text-gray-700">WhatsApp: <strong className="text-emerald-700 font-semibold">{sub.whatsapp}</strong></div>
                    )}
                    {sub.company && (
                      <div className="text-gray-600">Company: <strong>{sub.company}</strong></div>
                    )}
                    <div className="bg-white p-2.5 rounded border border-gray-100 text-gray-800 mt-1 whitespace-pre-wrap">
                      {sub.message}
                    </div>

                    <div className="pt-2 flex gap-2">
                      <a
                        href={`https://wa.me/${sub.whatsapp.replace(/[^0-9]/g, '')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1"
                      >
                        <MessageSquare className="w-3 h-3" />
                        Reply on WhatsApp
                      </a>
                      <a
                        href={`mailto:${sub.email}`}
                        className="bg-blue-50 hover:bg-blue-100 text-blue-700 px-3 py-1.5 rounded-lg text-[11px] font-semibold inline-flex items-center gap-1"
                      >
                        <Mail className="w-3 h-3" />
                        Reply via Email
                      </a>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end">
              <button
                onClick={() => setShowSubmissions(false)}
                className="bg-black text-white px-5 py-2 rounded-xl text-xs font-medium cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

