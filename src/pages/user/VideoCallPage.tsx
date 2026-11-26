import { useState, useRef, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Video, Mic, MicOff, VideoOff, PhoneOff, MessageCircle, Clock, ScreenShare, User, FileText, Calendar } from 'lucide-react';
import { mockAppointments, mockPatients, mockMessages, mockConversations } from '@/mockData';
import type { Message } from '@/types';

export default function VideoCallPage() {
  const { appointmentId } = useParams();
  const appointment = mockAppointments.find((a) => a.id === Number(appointmentId));
  const [micOn, setMicOn] = useState(true);
  const [videoOn, setVideoOn] = useState(true);
  const [screenShare, setScreenShare] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [activeTab, setActiveTab] = useState<'chat' | 'patient' | 'appointment'>('chat');
  const [chatMessages, setChatMessages] = useState<Message[]>(mockMessages[1] || []);
  const [chatInput, setChatInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    const newMsg: Message = {
      id: Date.now(),
      conversationId: 1,
      senderId: 1,
      senderName: 'You',
      content: chatInput,
      sentAt: new Date().toISOString(),
      read: true,
    };
    setChatMessages([...chatMessages, newMsg]);
    setChatInput('');
  };

  if (!appointment) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-ink-950 text-white">
        <div className="text-center">
          <p className="text-lg font-medium">Appointment not found</p>
          <Link to="/appointments" className="btn-primary mt-4 inline-flex">Back to Appointments</Link>
        </div>
      </div>
    );
  }

  const patient = mockPatients[0];

  return (
    <div className="min-h-screen bg-ink-950 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-ink-900/50">
        <div className="flex items-center gap-3 text-white">
          <div className="p-1.5 rounded-lg bg-accent-600"><Video className="h-4 w-4" /></div>
          <div>
            <p className="font-medium text-sm">{appointment.specialistName}</p>
            <p className="text-xs text-ink-400">{appointment.specialistType}</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-ink-300 text-sm">
          <Clock className="h-4 w-4" />
          {formatTime(elapsed)}
          <span className="ml-2 flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-green-500" /> Connected
          </span>
        </div>
      </div>

      <div className="flex-1 flex">
        {/* Main Video Area */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl aspect-video bg-ink-800 rounded-2xl overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <img src={appointment.specialistAvatar} alt={appointment.specialistName} className="h-32 w-32 rounded-full object-cover mx-auto" />
                <p className="text-white font-medium mt-4">{appointment.specialistName}</p>
                <p className="text-ink-400 text-sm">{videoOn ? 'Camera on' : 'Camera off'}</p>
              </div>
            </div>

            {/* Self view */}
            <div className="absolute bottom-4 right-4 w-32 h-24 bg-ink-700 rounded-xl overflow-hidden border-2 border-ink-600 flex items-center justify-center">
              {videoOn ? (
                <div className="text-ink-400 text-xs">You</div>
              ) : (
                <VideoOff className="h-6 w-6 text-ink-500" />
              )}
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="w-80 bg-ink-900 flex flex-col border-l border-ink-800">
          {/* Tabs */}
          <div className="flex border-b border-ink-800">
            {([
              { key: 'chat', label: 'Chat', icon: MessageCircle },
              { key: 'patient', label: 'Patient', icon: User },
              { key: 'appointment', label: 'Info', icon: Calendar },
            ] as const).map((t) => (
              <button
                key={t.key}
                onClick={() => setActiveTab(t.key)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-3 text-xs font-medium transition-colors ${
                  activeTab === t.key ? 'text-accent-400 border-b-2 border-accent-500' : 'text-ink-400 hover:text-ink-200'
                }`}
              >
                <t.icon className="h-3.5 w-3.5" /> {t.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-hidden flex flex-col">
            {activeTab === 'chat' && (
              <>
                <div className="flex-1 overflow-y-auto p-4 space-y-3">
                  {chatMessages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.senderId === 1 ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] rounded-xl px-3 py-2 ${msg.senderId === 1 ? 'bg-accent-600 text-white' : 'bg-ink-800 text-ink-100'}`}>
                        <p className="text-xs">{msg.content}</p>
                        <p className={`text-[10px] mt-1 ${msg.senderId === 1 ? 'text-accent-200' : 'text-ink-500'}`}>
                          {new Date(msg.sentAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </p>
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef} />
                </div>
                <div className="p-3 border-t border-ink-800 flex gap-2">
                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                    className="flex-1 bg-ink-800 text-white text-sm rounded-lg px-3 py-2 border border-ink-700 focus:border-accent-500 outline-none"
                  />
                  <button onClick={handleSendChat} className="p-2 rounded-lg bg-accent-600 text-white hover:bg-accent-700 transition-colors">
                    <MessageCircle className="h-4 w-4" />
                  </button>
                </div>
              </>
            )}

            {activeTab === 'patient' && patient && (
              <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
                <div>
                  <p className="text-xs text-ink-500 uppercase mb-2">Patient Profile</p>
                  <div className="flex items-center gap-3 mb-3">
                    <img src={patient.avatarUrl} alt={patient.name} className="h-12 w-12 rounded-xl object-cover" />
                    <div>
                      <p className="text-white font-medium">{patient.name}</p>
                      <p className="text-xs text-ink-400">{patient.age} yrs · {patient.gender.toLowerCase()}</p>
                    </div>
                  </div>
                  <div className="space-y-1 text-xs text-ink-300">
                    <p>Height: {patient.healthInfo.height} cm</p>
                    <p>Weight: {patient.healthInfo.weight} kg</p>
                    <p>BMI: {patient.healthInfo.bmi}</p>
                    <p>Location: {patient.healthInfo.location || 'N/A'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-ink-500 uppercase mb-2">Health Information</p>
                  <div className="space-y-1 text-xs text-ink-300">
                    <p>Conditions: {patient.healthInfo.conditions?.join(', ') || 'None'}</p>
                    <p>Allergies: {patient.healthInfo.allergies?.join(', ') || 'None'}</p>
                    <p>Activity: {patient.healthInfo.activityLevel?.toLowerCase() || 'N/A'}</p>
                    <p>Sleep: {patient.healthInfo.sleepQuality?.toLowerCase() || 'N/A'}</p>
                  </div>
                </div>
                <div>
                  <p className="text-xs text-ink-500 uppercase mb-2">Current Concern</p>
                  <div className="space-y-1 text-xs text-ink-300">
                    <p>Goal: {patient.goal}</p>
                    <p>Plan: {patient.currentPlan}</p>
                    <p>Progress: {patient.progress}%</p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'appointment' && (
              <div className="flex-1 overflow-y-auto p-4 space-y-3 text-sm">
                <div className="space-y-2">
                  <div className="flex justify-between"><span className="text-ink-400">Date</span><span className="text-white">{appointment.date}</span></div>
                  <div className="flex justify-between"><span className="text-ink-400">Time</span><span className="text-white">{appointment.time}</span></div>
                  <div className="flex justify-between"><span className="text-ink-400">Type</span><span className="text-white">{appointment.type === 'VIDEO' ? 'Video' : 'In-Person'}</span></div>
                  <div className="flex justify-between"><span className="text-ink-400">Status</span><span className="text-white">{appointment.status}</span></div>
                  {appointment.reason && <div className="flex justify-between"><span className="text-ink-400">Reason</span><span className="text-white">{appointment.reason}</span></div>}
                </div>
                {appointment.notes && (
                  <div className="p-3 rounded-xl bg-ink-800">
                    <p className="text-xs text-ink-500 mb-1">Notes</p>
                    <p className="text-xs text-ink-200">{appointment.notes}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 px-6 py-6 bg-ink-900/50">
        <button
          onClick={() => setMicOn(!micOn)}
          className={`p-4 rounded-full transition-colors ${micOn ? 'bg-ink-700 text-white hover:bg-ink-600' : 'bg-red-600 text-white hover:bg-red-700'}`}
          aria-label="Toggle microphone"
        >
          {micOn ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
        </button>
        <button
          onClick={() => setVideoOn(!videoOn)}
          className={`p-4 rounded-full transition-colors ${videoOn ? 'bg-ink-700 text-white hover:bg-ink-600' : 'bg-red-600 text-white hover:bg-red-700'}`}
          aria-label="Toggle video"
        >
          {videoOn ? <Video className="h-5 w-5" /> : <VideoOff className="h-5 w-5" />}
        </button>
        <button
          onClick={() => setScreenShare(!screenShare)}
          className={`p-4 rounded-full transition-colors ${screenShare ? 'bg-accent-600 text-white' : 'bg-ink-700 text-white hover:bg-ink-600'}`}
          aria-label="Toggle screen share"
        >
          <ScreenShare className="h-5 w-5" />
        </button>
        <Link to="/appointments" className="p-4 rounded-full bg-red-600 text-white hover:bg-red-700 transition-colors" aria-label="End call">
          <PhoneOff className="h-5 w-5" />
        </Link>
      </div>
    </div>
  );
}
