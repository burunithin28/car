"use client";

import React from "react";
import {
  Calendar,
  Clock,
  RefreshCw,
  XCircle,
  Video,
  Phone,
  FileText,
  Download,
  Stethoscope,
} from "lucide-react";

type ServiceType = "mentor" | "doctor";

interface ProfessionalInfo {
  name: string;
  specialization: string;
  experience: string;
  hospital?: string; // only for doctor
}

interface PostBookingDashboardProps {
  type: ServiceType; // 🔥 NEW
  userName: string;
  service?: string; // for mentor
  specialty?: string; // for doctor
  mode: "audio" | "chat" | "video";
  date: string;
  time: string;
  phone?: string;
  concern?: string;
  reportsUploaded?: boolean;
  prescriptionUrl?: string;
  professional?: ProfessionalInfo;
  status: string;
  onReschedule?: () => void;
  onCancel?: () => void;
}

const PostBookingDashboard: React.FC<PostBookingDashboardProps> = ({
  type,
  userName,
  service,
  specialty,
  mode,
  date,
  time,
  phone,
  concern,
  reportsUploaded,
  prescriptionUrl,
  professional,
  status,
  onReschedule,
  onCancel,
}) => {
  const isDoctor = type === "doctor";

  const getStatusColor = () => {
    if (status === "confirmed") return "bg-green-100 text-green-700";
    if (status === "pending") return "bg-yellow-100 text-yellow-700";
    if (status === "in_progress") return "bg-blue-100 text-blue-700";
    if (status === "completed") return "bg-purple-100 text-purple-700";
    if (status === "cancelled") return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-700";
  };

  return (
    <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 shadow-lg">

      {/* Header */}
      <h1 className="text-2xl font-bold mb-2">
        Welcome back, {userName} {isDoctor ? "🩺" : "🌱"}
      </h1>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold">
          {isDoctor ? "Second Opinion Consultation" : `${service} Session`}
        </h2>

        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor()}`}>
          {status.replace("_", " ")}
        </span>
      </div>

      {/* Professional Info */}
      {professional && (
        <div className={`mb-6 p-4 rounded-2xl ${isDoctor ? "bg-blue-50 dark:bg-slate-700" : "bg-purple-50"}`}>
          <div className="flex items-center gap-2 mb-1">
            {isDoctor && <Stethoscope size={16} className="text-blue-600" />}
            <p className="font-semibold">{professional.name}</p>
          </div>

          <p className="text-sm text-gray-600 dark:text-gray-300">
            {professional.specialization} • {professional.experience}
          </p>

          {professional.hospital && (
            <p className="text-xs text-gray-500 mt-1">
              {professional.hospital}
            </p>
          )}
        </div>
      )}

      {/* Specialty / Concern */}
      {isDoctor ? (
        <div className="mb-4 text-sm">
          <p className="text-gray-500">Specialty</p>
          <p className="font-semibold">{specialty}</p>
        </div>
      ) : (
        <div className="mb-4 text-sm">
          <p className="text-gray-500">Concern</p>
          <p className="font-semibold">{concern}</p>
        </div>
      )}

      {/* Date & Time */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div className="flex items-center gap-3">
          <Calendar className={isDoctor ? "text-blue-600" : "text-purple-600"} />
          <div>
            <p className="text-xs text-gray-500">Date</p>
            <p className="font-semibold">{date}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Clock className={isDoctor ? "text-blue-600" : "text-purple-600"} />
          <div>
            <p className="text-xs text-gray-500">Time</p>
            <p className="font-semibold">{time}</p>
          </div>
        </div>
      </div>

      {/* Mode */}
      <div className={`mt-6 p-4 rounded-2xl text-sm ${isDoctor ? "bg-blue-50 dark:bg-slate-700" : "bg-purple-50"}`}>
        {mode === "video" && (
          <p className="flex items-center gap-2">
            <Video size={16} /> Video Consultation
          </p>
        )}

        {mode === "audio" && (
          <p className="flex items-center gap-2">
            <Phone size={16} />
            {isDoctor
              ? <>Doctor will call you on <strong>{phone}</strong></>
              : <>Mentor will call you on <strong>{phone}</strong></>}
          </p>
        )}

        {mode === "chat" && (
          <p>💬 Chat Session</p>
        )}
      </div>

      {/* Doctor Extras */}
      {isDoctor && (
        <>
          <div className="mt-4 text-sm">
            <p className="text-gray-500">Medical Reports</p>
            <p className="font-semibold flex items-center gap-2">
              <FileText size={16} />
              {reportsUploaded ? "Reports Uploaded" : "No Reports Uploaded"}
            </p>
          </div>

          {status === "completed" && prescriptionUrl && (
            <div className="mt-6">
              <a
                href={prescriptionUrl}
                target="_blank"
                className="flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 text-white rounded-xl font-semibold hover:bg-purple-700 transition"
              >
                <Download size={16} />
                Download Prescription
              </a>
            </div>
          )}
        </>
      )}

      {/* Actions */}
      {(status === "confirmed" || status === "pending") && (
        <div className="mt-6 grid sm:grid-cols-2 gap-3">
          <button
            onClick={onReschedule}
            className={`flex items-center justify-center gap-2 px-6 py-3 border-2 rounded-xl font-semibold ${
              isDoctor
                ? "border-blue-600 text-blue-600 hover:bg-blue-50"
                : "border-purple-600 text-purple-600 hover:bg-purple-50"
            }`}
          >
            <RefreshCw className="w-4 h-4" />
            Reschedule
          </button>

          <button
            onClick={onCancel}
            className="flex items-center justify-center gap-2 px-6 py-3 border-2 border-red-300 text-red-600 rounded-xl font-semibold hover:bg-red-50"
          >
            <XCircle className="w-4 h-4" />
            Cancel
          </button>
        </div>
      )}
    </div>
  );
};

export default PostBookingDashboard;
