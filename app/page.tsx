'use client';

import { useState, useEffect } from 'react';

interface Task {
  time: string;
  type: string;
  details: string;
  completed: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([
    { time: '7:00 AM', type: 'ঘুম থেকে ওঠা', details: 'পানি পান, ফ্রেশ হওয়া', completed: false },
    { time: '7:20–8:00 AM', type: 'সকাল রুটিন', details: 'সকালের নাস্তা + হেয়ার কেয়ার', completed: false },
    { time: '8:00–10:00 AM', type: 'শেখা', details: 'SEO, Storytelling, Social Media Management ইত্যাদি', completed: false },
    { time: '10:00–10:30 AM', type: 'বিরতি', details: 'বিশ্রাম, চা বা পানি পান', completed: false },
    { time: '10:30 AM–12:30 PM', type: 'কনটেন্ট কাজ', details: 'রিসার্চ, স্ক্রিপ্ট রাইটিং', completed: false },
    { time: '12:30–1:30 PM', type: 'লাঞ্চ ও বিশ্রাম', details: '৩০ মিনিট দুপুরের ঘুমসহ', completed: false },
    { time: '1:30–2:30 PM', type: 'ব্যায়াম', details: 'কার্ডিও, স্ট্রেচিং, ওয়ার্কআউট', completed: false },
    { time: '2:30–6:30 PM', type: 'কনটেন্ট ক্রিয়েশন', details: 'ভিডিও এডিটিং, থাম্বনেইল, আপলোড প্রস্তুতি', completed: false },
    { time: '6:30–7:00 PM', type: 'প্রস্তুতি', details: 'হালকা খাবার, লাইভ সেটআপ রেডি', completed: false },
    { time: '7:00–10:00 PM', type: 'লাইভ স্ট্রিম', details: 'YouTube বা Rooter.io তে স্ট্রিম', completed: false },
    { time: '10:00–10:30 PM', type: 'পোস্ট-স্ট্রিম কাজ', details: 'ফিডব্যাক দেখা, মন্তব্যের উত্তর', completed: false },
    { time: '10:30–11:30 PM', type: 'রিল্যাক্স টাইম', details: 'মুভি, মিউজিক, নিজস্ব সময়', completed: false },
    { time: '11:30 PM', type: 'ঘুম', details: 'পরের দিনের প্রস্তুতি', completed: false },
  ]);

  const [currentTime, setCurrentTime] = useState(new Date());
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 60000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const completed = tasks.filter(t => t.completed).length;
    setProgress(Math.round((completed / tasks.length) * 100));
  }, [tasks]);

  const toggleTask = (index: number) => {
    const newTasks = [...tasks];
    newTasks[index].completed = !newTasks[index].completed;
    setTasks(newTasks);
  };

  const resetAll = () => {
    setTasks(tasks.map(task => ({ ...task, completed: false })));
  };

  const getCurrentTaskIndex = () => {
    const hour = currentTime.getHours();
    const minute = currentTime.getMinutes();

    if (hour < 7) return -1;
    if (hour === 7 && minute < 20) return 0;
    if (hour === 7 || (hour === 8 && minute === 0)) return 1;
    if (hour >= 8 && hour < 10) return 2;
    if (hour === 10 && minute < 30) return 3;
    if (hour === 10 && minute >= 30 || hour === 11 || (hour === 12 && minute < 30)) return 4;
    if (hour === 12 && minute >= 30 || (hour === 13 && minute < 30)) return 5;
    if (hour === 13 && minute >= 30 || (hour === 14 && minute < 30)) return 6;
    if (hour >= 14 && minute >= 30 && hour < 18) return 7;
    if (hour === 18 && minute >= 30 || hour === 19) return 8;
    if (hour >= 19 && hour < 22) return 9;
    if (hour === 22 && minute < 30) return 10;
    if (hour === 22 && minute >= 30 || hour === 23 && minute < 30) return 11;
    if (hour === 23 && minute >= 30) return 12;

    return -1;
  };

  const currentTaskIndex = getCurrentTaskIndex();

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-8 text-white">
            <h1 className="text-4xl font-bold mb-2">দৈনিক রুটিন ট্র্যাকার</h1>
            <p className="text-purple-100 text-lg">
              {currentTime.toLocaleDateString('bn-BD', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
            <p className="text-purple-100 text-2xl mt-2 font-semibold">
              {currentTime.toLocaleTimeString('bn-BD', {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </p>
          </div>

          {/* Progress Bar */}
          <div className="p-6 bg-gray-50 border-b">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-semibold text-gray-700">অগ্রগতি</span>
              <div className="flex items-center gap-3">
                <span className="text-sm font-bold text-purple-600">{progress}%</span>
                <button
                  onClick={resetAll}
                  className="text-xs bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1 rounded-full transition-colors"
                >
                  রিসেট
                </button>
              </div>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
              <div
                className="bg-gradient-to-r from-green-400 to-green-600 h-3 rounded-full transition-all duration-500 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Tasks List */}
          <div className="p-6">
            <div className="space-y-3">
              {tasks.map((task, index) => (
                <div
                  key={index}
                  className={`relative border rounded-xl p-5 transition-all duration-300 cursor-pointer ${
                    task.completed
                      ? 'bg-green-50 border-green-300 shadow-sm'
                      : currentTaskIndex === index
                      ? 'bg-yellow-50 border-yellow-400 shadow-lg ring-2 ring-yellow-300'
                      : 'bg-white border-gray-200 hover:border-purple-300 hover:shadow-md'
                  }`}
                  onClick={() => toggleTask(index)}
                >
                  {currentTaskIndex === index && (
                    <div className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg animate-pulse">
                      চলমান
                    </div>
                  )}

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 mt-1">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                          task.completed
                            ? 'bg-green-500 border-green-500'
                            : 'border-gray-300 hover:border-purple-500'
                        }`}
                      >
                        {task.completed && (
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </div>
                    </div>

                    <div className="flex-grow">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="text-sm font-semibold text-purple-600 bg-purple-100 px-3 py-1 rounded-full">
                          {task.time}
                        </span>
                      </div>
                      <h3
                        className={`text-lg font-bold mb-1 ${
                          task.completed ? 'text-gray-500 line-through' : 'text-gray-800'
                        }`}
                      >
                        {task.type}
                      </h3>
                      <p
                        className={`text-sm ${
                          task.completed ? 'text-gray-400' : 'text-gray-600'
                        }`}
                      >
                        {task.details}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 p-6 text-center border-t">
            <p className="text-sm text-gray-600">
              সম্পন্ন: {tasks.filter(t => t.completed).length} / {tasks.length} টি কাজ
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
