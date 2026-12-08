"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Info,
  MessageCircle,
  Phone,
  Printer,
  Users,
} from "lucide-react";
import type { Room } from "@/lib/types";
import {
  CONTACT_CONFIG,
  getDefaultContactForCategory,
} from "@/config/contact";
import { ENQUIRY_READY_NOTICE } from "@/lib/constants";
import {
  addDaysIso,
  calculateNights,
  formatDisplayDate,
  formatINR,
  generateReferenceId,
  getTodayIso,
  isValidPhoneInput,
  saveLocalEnquiryRef,
} from "@/lib/utils";
import {
  createQuickWhatsappUrl,
  createRoomBookingWhatsapp,
  openWhatsappClickToChat,
} from "@/lib/whatsapp";
import { VisualCaptionBadge } from "@/components/motion/MotionPrimitives";
import { SafeImage } from "@/components/ui/SafeImage";

interface RoomBookingFlowProps {
  initialRooms: Room[];
}

interface RoomOptionSummary {
  room: Room;
  nights: number;
  canSelect: boolean;
  occupancyFits: boolean;
  estimatedTotal: number | null;
  statusLabel: string;
  reason?: string;
}

interface EnquiryReceipt {
  referenceId: string;
  bookingDate: string;
  checkOutDate: string;
  arrivalTime?: string;
  roomName: string;
  estimatedTotal: number | null;
  message: string;
  whatsappUrl: string;
  deskDisplay: string;
  deskLabel: string;
  popupOpened: boolean;
}

export function RoomBookingFlow({ initialRooms }: RoomBookingFlowProps) {
  const searchParams = useSearchParams();
  const today = getTodayIso();
  const defaultDesk = getDefaultContactForCategory("room");

  const initialCheckInParam = searchParams.get("checkIn") || addDaysIso(today, 1);
  const safeInitialCheckIn =
    initialCheckInParam >= today ? initialCheckInParam : addDaysIso(today, 1);
  const initialCheckOutParam = searchParams.get("checkOut");
  const safeInitialCheckOut =
    initialCheckOutParam && initialCheckOutParam > safeInitialCheckIn
      ? initialCheckOutParam
      : addDaysIso(safeInitialCheckIn, 1);

  const initialAdults = Math.max(
    1,
    Number(searchParams.get("adults") || "2") || 2
  );
  const initialChildren = Math.max(
    0,
    Number(searchParams.get("children") || "0") || 0
  );
  const initialRoomIdParam = searchParams.get("roomId");

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [checkIn, setCheckIn] = useState(safeInitialCheckIn);
  const [checkOut, setCheckOut] = useState(safeInitialCheckOut);
  const [arrivalTime, setArrivalTime] = useState("12:00 PM");
  const [adults, setAdults] = useState(initialAdults);
  const [children, setChildren] = useState(initialChildren);
  const [unitsRequested, setUnitsRequested] = useState(1);

  const [selectedRoomId, setSelectedRoomId] = useState<number | null>(
    initialRoomIdParam && /^\d+$/.test(initialRoomIdParam)
      ? Number(initialRoomIdParam)
      : initialRooms[0]?.id ?? null
  );
  const [selectedDeskWhatsapp, setSelectedDeskWhatsapp] = useState<string>(
    defaultDesk.whatsapp
  );

  // Guest details (held strictly in local React state — never stored in localStorage)
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");

  const [selectionError, setSelectionError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [receipt, setReceipt] = useState<EnquiryReceipt | null>(null);
  const [copied, setCopied] = useState(false);
  const lastSubmitRef = useRef(0);

  const nights = useMemo(
    () => calculateNights(checkIn, checkOut),
    [checkIn, checkOut]
  );

  const roomOptions: RoomOptionSummary[] = useMemo(() => {
    const totalGuests = adults + children;
    return initialRooms.map((room) => {
      const occupancyFits =
        adults <= room.maxAdults * unitsRequested &&
        totalGuests <= room.maxOccupancy * unitsRequested;
      const estimatedTotal =
        room.pricePerNight !== null && nights > 0
          ? room.pricePerNight * nights * unitsRequested
          : null;

      if (!room.isAvailable) {
        return {
          room,
          nights,
          canSelect: false,
          occupancyFits,
          estimatedTotal,
          statusLabel: "Unavailable",
          reason: "This room category is currently unavailable for enquiry.",
        };
      }

      return {
        room,
        nights,
        canSelect: occupancyFits && nights > 0 && checkIn >= today,
        occupancyFits,
        estimatedTotal,
        statusLabel: occupancyFits
          ? "Enquire via WhatsApp"
          : "Increase Rooms / Select Suite",
        reason: !occupancyFits
          ? `Exceeds maximum occupancy (${room.maxOccupancy} guests / ${room.maxAdults} adults per room). Increase room count or choose a larger suite.`
          : nights < 1
          ? "Check-out date must be after check-in date."
          : undefined,
      };
    });
  }, [initialRooms, adults, children, unitsRequested, nights, checkIn, today]);

  const selectedResult = useMemo(
    () => roomOptions.find((r) => r.room.id === selectedRoomId) || null,
    [roomOptions, selectedRoomId]
  );
  const activeRoom = selectedResult?.room || null;

  // Live preview message for Step 3 review
  const previewPayload = useMemo(() => {
    if (!activeRoom || !selectedResult) return null;
    return createRoomBookingWhatsapp({
      overrideNumber: selectedDeskWhatsapp,
      customerName: customerName.trim() || "[Customer Name]",
      customerPhone: customerPhone.trim() || "[Phone Number]",
      checkInDate: checkIn,
      checkOutDate: checkOut,
      nights,
      adults,
      children,
      roomCategory: `${activeRoom.name} (${activeRoom.category})`,
      roomsCount: unitsRequested,
      arrivalTime,
      estimatedPrice: selectedResult.estimatedTotal,
      specialRequests: specialRequests.trim(),
    });
  }, [
    activeRoom,
    selectedResult,
    selectedDeskWhatsapp,
    customerName,
    customerPhone,
    checkIn,
    checkOut,
    nights,
    adults,
    children,
    unitsRequested,
    arrivalTime,
    specialRequests,
  ]);

  const handleContinueToGuest = () => {
    if (checkIn < today) {
      setSelectionError("Check-in date cannot be in the past.");
      return;
    }
    if (nights < 1) {
      setSelectionError("Check-out date must be after the check-in date.");
      return;
    }
    if (!selectedResult || !selectedResult.canSelect) {
      setSelectionError(
        selectedResult?.reason ||
          "Please select a suitable room category to continue."
      );
      return;
    }
    setSelectionError(null);
    setFormError(null);
    setStep(2);
    window.scrollTo({ top: 260, behavior: "smooth" });
  };

  const handleContinueToReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerName.trim().length < 2) {
      setFormError("Please enter your full name.");
      return;
    }
    if (!isValidPhoneInput(customerPhone)) {
      setFormError("Please enter a valid 10+ digit contact phone number.");
      return;
    }
    setFormError(null);
    setStep(3);
    window.scrollTo({ top: 260, behavior: "smooth" });
  };

  const handleSendWhatsappEnquiry = () => {
    if (!activeRoom || !selectedResult) {
      setFormError("Please select a room category first.");
      return;
    }
    if (customerName.trim().length < 2 || !isValidPhoneInput(customerPhone)) {
      setFormError("Please enter your valid name and phone number.");
      setStep(2);
      return;
    }
    const now = Date.now();
    if (now - lastSubmitRef.current < 500) return;
    lastSubmitRef.current = now;

    const referenceId = generateReferenceId("room");
    const payload = createRoomBookingWhatsapp({
      overrideNumber: selectedDeskWhatsapp,
      referenceId,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      checkInDate: checkIn,
      checkOutDate: checkOut,
      nights,
      adults,
      children,
      roomCategory: `${activeRoom.name} (${activeRoom.category})`,
      roomsCount: unitsRequested,
      arrivalTime,
      estimatedPrice: selectedResult.estimatedTotal,
      specialRequests: specialRequests.trim(),
    });

    const popupOpened = openWhatsappClickToChat(payload.url);

    // Save only non-sensitive temporary reference metadata locally
    saveLocalEnquiryRef({
      referenceId,
      category: "room",
      categoryLabel: "Room Booking",
      bookingDate: checkIn,
      checkOutDate: checkOut,
      guestCount: adults + children,
      summary: `${activeRoom.name}${
        unitsRequested > 1 ? ` × ${unitsRequested} Rooms` : ""
      } (${nights} ${nights === 1 ? "Night" : "Nights"})`,
      deskDisplay: payload.contact.display,
      deskWhatsapp: payload.contact.whatsapp,
      createdAt: new Date().toISOString(),
    });

    setReceipt({
      referenceId,
      bookingDate: checkIn,
      checkOutDate: checkOut,
      arrivalTime,
      roomName: activeRoom.name,
      estimatedTotal: selectedResult.estimatedTotal,
      message: payload.message,
      whatsappUrl: payload.url,
      deskDisplay: payload.contact.display,
      deskLabel: payload.contact.label,
      popupOpened,
    });
    setStep(4);
    window.scrollTo({ top: 240, behavior: "smooth" });
  };

  const handleCopyRef = async () => {
    if (!receipt) return;
    try {
      await navigator.clipboard.writeText(receipt.referenceId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  const steps = [
    { num: 1, label: "Dates & Room" },
    { num: 2, label: "Guest Details" },
    { num: 3, label: "Review Message" },
    { num: 4, label: "Send on WhatsApp" },
  ];

  return (
    <div>
      {/* Stepper */}
      <div className="mb-10 border border-[#2A0810]/12 bg-white p-4 sm:p-5">
        <ol className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {steps.map((s) => {
            const done = step > s.num;
            const current = step === s.num;
            return (
              <li key={s.num} className="flex items-center gap-3">
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center border text-xs font-semibold transition-colors ${
                    done
                      ? "border-[#2A0810] bg-[#2A0810] text-[#DFC896]"
                      : current
                      ? "border-[#C8A96A] bg-[#C8A96A] text-[#180409]"
                      : "border-[#2A0810]/20 text-[#5E5154]"
                  }`}
                >
                  {done ? <Check className="h-4 w-4" /> : s.num}
                </span>
                <span
                  className={`text-[11px] font-medium uppercase tracking-[0.14em] ${
                    current || done ? "text-[#2A0810]" : "text-[#8C7E80]"
                  }`}
                >
                  {s.label}
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      {/* STEP 4: ENQUIRY READY RECEIPT */}
      {step === 4 && receipt ? (
        <div className="mx-auto max-w-3xl border border-[#C8A96A]/50 bg-white p-8 sm:p-12 shadow-sm">
          <div className="text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-[#C8A96A] bg-[#FAF6F0] text-[#7A5E2A]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7A5E2A]">
              Temporary Enquiry Prepared · Not Yet Confirmed
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl text-[#2A0810]">
              Thank You, {customerName}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm font-medium leading-relaxed text-[#2A0810]">
              {ENQUIRY_READY_NOTICE}
            </p>
            <p className="mx-auto mt-2 max-w-xl text-xs leading-relaxed text-[#5E5154]">
              {receipt.popupOpened
                ? `WhatsApp opened for ${receipt.deskLabel} (${receipt.deskDisplay}). Please review your prefilled details and tap Send inside WhatsApp. Your room is not reserved until confirmed manually by VIRAAT HOTEL & RESTAURANT.`
                : `Tap "Open WhatsApp & Send" below to launch chat with ${receipt.deskLabel} (${receipt.deskDisplay}). Your room is not reserved until confirmed manually by VIRAAT HOTEL & RESTAURANT.`}
            </p>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border border-[#C8A96A]/45 bg-[#FAF6F0] px-6 py-4">
            <div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#5E5154]">
                Temporary Frontend Reference ID
              </div>
              <div className="mt-0.5 font-mono text-xl font-bold tracking-wider text-[#2A0810]">
                {receipt.referenceId}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyRef}
                className="inline-flex items-center gap-1.5 border border-[#2A0810]/25 bg-white px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] hover:border-[#2A0810] cursor-pointer"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>{copied ? "Copied" : "Copy ID"}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-1.5 border border-[#2A0810]/25 bg-white px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] hover:border-[#2A0810] cursor-pointer"
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Print</span>
              </button>
            </div>
          </div>

          <dl className="mt-8 grid grid-cols-1 gap-4 border-y border-[#2A0810]/12 py-6 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[#5E5154]">
                Room Category
              </dt>
              <dd className="mt-1 font-medium text-[#2A0810]">
                {receipt.roomName}
                {unitsRequested > 1 ? ` × ${unitsRequested} Rooms` : ""}
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[#5E5154]">
                Enquiry Status
              </dt>
              <dd className="mt-1 inline-flex items-center border border-amber-700/30 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wider text-amber-800">
                Awaiting Hotel Confirmation
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[#5E5154]">
                Check-In → Check-Out
              </dt>
              <dd className="mt-1 font-medium text-[#2A0810]">
                {formatDisplayDate(receipt.bookingDate)} →{" "}
                {formatDisplayDate(receipt.checkOutDate)} ({nights}{" "}
                {nights === 1 ? "night" : "nights"})
              </dd>
            </div>
            <div>
              <dt className="text-xs uppercase tracking-[0.16em] text-[#5E5154]">
                Estimated Total
              </dt>
              <dd className="mt-1 font-medium text-[#2A0810]">
                {formatINR(receipt.estimatedTotal, "Tariff on Request")}
              </dd>
            </div>
          </dl>

          {/* Message Preview */}
          <div className="mt-6 border border-[#2A0810]/12 bg-[#FAF6F0]/70 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A5E2A]">
              Prefilled WhatsApp Message ({receipt.deskDisplay})
            </p>
            <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#2A0810]">
              {receipt.message}
            </pre>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href={receipt.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C]"
            >
              <MessageCircle className="h-4 w-4 text-[#25D366]" />
              <span>Open WhatsApp &amp; Send</span>
            </a>
            <button
              type="button"
              onClick={() => {
                setReceipt(null);
                setStep(1);
              }}
              className="inline-flex items-center gap-2 border border-[#2A0810]/25 px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] hover:border-[#2A0810] cursor-pointer"
            >
              Edit / New Enquiry
            </button>
            <Link
              href="/rooms"
              className="inline-flex items-center gap-2 border border-[#2A0810]/20 px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#5E5154] hover:text-[#2A0810]"
            >
              Back to Rooms
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* LEFT MAIN WORKFLOW */}
          <div className="lg:col-span-8 space-y-6">
            {step === 1 && (
              <>
                <div className="border border-[#2A0810]/12 bg-white p-6 sm:p-7">
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
                    1. Select Stay Dates &amp; Guests
                  </h2>
                  <p className="mt-1 text-xs text-[#5E5154]">
                    All room submissions are booking enquiries confirmed
                    personally by the hotel via WhatsApp.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    <div className="lg:col-span-2">
                      <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                        Check-In Date *
                      </label>
                      <input
                        type="date"
                        min={today}
                        value={checkIn}
                        onChange={(e) => {
                          const v = e.target.value;
                          setCheckIn(v);
                          if (v >= checkOut) setCheckOut(addDaysIso(v, 1));
                          setSelectionError(null);
                        }}
                        className="input-luxury"
                      />
                    </div>
                    <div className="lg:col-span-2">
                      <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                        Check-Out Date *
                      </label>
                      <input
                        type="date"
                        min={addDaysIso(checkIn, 1)}
                        value={checkOut}
                        onChange={(e) => {
                          setCheckOut(e.target.value);
                          setSelectionError(null);
                        }}
                        className="input-luxury"
                      />
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                        Rooms
                      </label>
                      <select
                        value={unitsRequested}
                        onChange={(e) => {
                          setUnitsRequested(Number(e.target.value));
                          setSelectionError(null);
                        }}
                        className="input-luxury"
                      >
                        {[1, 2, 3, 4, 5].map((n) => (
                          <option key={n} value={n}>
                            {n}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3 items-end">
                    <div>
                      <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                        Adults *
                      </label>
                      <select
                        value={adults}
                        onChange={(e) => {
                          setAdults(Number(e.target.value));
                          setSelectionError(null);
                        }}
                        className="input-luxury"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Adult" : "Adults"}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                        Children
                      </label>
                      <select
                        value={children}
                        onChange={(e) => {
                          setChildren(Number(e.target.value));
                          setSelectionError(null);
                        }}
                        className="input-luxury"
                      >
                        {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                          <option key={n} value={n}>
                            {n} {n === 1 ? "Child" : "Children"}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                        Est. Arrival Time
                      </label>
                      <select
                        value={arrivalTime}
                        onChange={(e) => setArrivalTime(e.target.value)}
                        className="input-luxury"
                      >
                        {[
                          "Flexible",
                          "09:00 AM",
                          "10:00 AM",
                          "11:00 AM",
                          "12:00 PM",
                          "01:00 PM",
                          "02:00 PM",
                          "04:00 PM",
                          "06:00 PM",
                          "08:00 PM",
                          "10:00 PM",
                        ].map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {selectionError && (
                  <div className="flex items-start gap-2.5 border border-rose-700/25 bg-rose-50 p-4 text-sm text-rose-900">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{selectionError}</span>
                  </div>
                )}

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif text-2xl text-[#2A0810]">
                      Choose Your Room Category
                    </h3>
                    <span className="text-xs text-[#5E5154]">
                      {nights} {nights === 1 ? "Night" : "Nights"} ·{" "}
                      {adults + children} Guests
                    </span>
                  </div>

                  {roomOptions.map((item) => {
                    const isSelected = selectedRoomId === item.room.id;
                    return (
                      <div
                        key={item.room.id}
                        className={`grid grid-cols-1 gap-5 border bg-white p-5 transition-all sm:grid-cols-12 ${
                          isSelected
                            ? "border-[#C8A96A] ring-1 ring-[#C8A96A]"
                            : "border-[#2A0810]/12 hover:border-[#C8A96A]/60"
                        } ${!item.canSelect ? "opacity-75" : ""}`}
                      >
                        <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[200px] sm:col-span-4 overflow-hidden bg-[#1C050B]">
                          <SafeImage
                            src={
                              item.room.images?.[0] || "/images/suite-deluxe.jpg"
                            }
                            alt={item.room.name}
                            fallbackSrc="/images/suite-deluxe.jpg"
                            className="h-full w-full object-cover"
                          />
                          {item.room.isPlaceholderVisual && (
                            <div className="absolute bottom-2 left-2">
                              <VisualCaptionBadge show />
                            </div>
                          )}
                        </div>

                        <div className="sm:col-span-8 flex flex-col justify-between">
                          <div>
                            <div className="flex flex-wrap items-start justify-between gap-2">
                              <div>
                                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A5E2A]">
                                  {item.room.category}
                                </span>
                                <h4 className="font-serif text-2xl text-[#2A0810]">
                                  {item.room.name}
                                </h4>
                              </div>
                              <span
                                className={`border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] ${
                                  item.canSelect
                                    ? "border-[#C8A96A]/50 bg-[#FAF6F0] text-[#7A5E2A]"
                                    : "border-amber-700/30 bg-amber-50 text-amber-800"
                                }`}
                              >
                                {item.statusLabel}
                              </span>
                            </div>

                            <p className="mt-2 text-xs leading-relaxed text-[#5E5154]">
                              {item.room.shortDescription}
                            </p>

                            <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#5E5154]">
                              <span className="inline-flex items-center gap-1.5">
                                <BedDouble className="h-3.5 w-3.5 text-[#9C7E42]" />
                                {item.room.bedInfo}
                              </span>
                              <span className="inline-flex items-center gap-1.5">
                                <Users className="h-3.5 w-3.5 text-[#9C7E42]" />
                                Up to {item.room.maxOccupancy} guests/room (
                                {item.room.maxAdults}A / {item.room.maxChildren}C)
                              </span>
                            </div>

                            {item.reason && (
                              <p className="mt-2.5 flex items-start gap-1.5 text-xs text-rose-800">
                                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                                <span>{item.reason}</span>
                              </p>
                            )}
                          </div>

                          <div className="mt-5 flex flex-wrap items-end justify-between gap-4 border-t border-[#2A0810]/10 pt-4">
                            <div>
                              <div className="text-[10px] uppercase tracking-[0.18em] text-[#5E5154]">
                                {item.room.pricePerNight !== null
                                  ? `${formatINR(item.room.pricePerNight)} / night`
                                  : "Direct Hotel Tariff"}
                              </div>
                              <div className="font-serif text-xl font-semibold text-[#2A0810]">
                                {item.estimatedTotal !== null
                                  ? `${formatINR(item.estimatedTotal)} est.`
                                  : "Tariff on Request"}
                              </div>
                            </div>

                            <div className="flex items-center gap-2.5">
                              <Link
                                href={`/rooms/${item.room.slug}`}
                                className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#5E5154] underline-offset-4 hover:text-[#2A0810] hover:underline"
                              >
                                Room Info
                              </Link>
                              <button
                                type="button"
                                disabled={!item.canSelect}
                                onClick={() => {
                                  setSelectedRoomId(item.room.id);
                                  setSelectionError(null);
                                }}
                                className={`px-5 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45 ${
                                  isSelected
                                    ? "bg-[#C8A96A] text-[#180409]"
                                    : "bg-[#2A0810] text-[#FAF6F0] hover:bg-[#4A0E1C]"
                                }`}
                              >
                                {isSelected ? "Selected ✓" : "Select Room"}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    disabled={!selectedResult || !selectedResult.canSelect}
                    onClick={handleContinueToGuest}
                    className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FAF6F0] hover:bg-[#4A0E1C] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <span>Continue to Guest Details</span>
                    <ArrowRight className="h-4 w-4 text-[#DFC896]" />
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <form
                onSubmit={handleContinueToReview}
                className="border border-[#2A0810]/12 bg-white p-6 sm:p-8 space-y-5"
              >
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
                    2. Guest Details
                  </h2>
                  <p className="mt-1 text-xs text-[#5E5154]">
                    Enter your name, phone number, and any special requests to
                    prefill your WhatsApp booking enquiry message.
                  </p>
                </div>

                {formError && (
                  <div className="flex items-start gap-2 border border-rose-700/25 bg-rose-50 p-3.5 text-xs text-rose-900">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                      Customer Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Enter your full name"
                      className="input-luxury"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="+91 98XXXXXXXX"
                      className="input-luxury"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="mb-1.5 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                      Special Requests (Optional)
                    </label>
                    <textarea
                      rows={4}
                      value={specialRequests}
                      onChange={(e) => setSpecialRequests(e.target.value)}
                      placeholder="e.g. Early check-in request, bedding preference, extra mattress, wedding stay..."
                      className="input-luxury"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#2A0810]/10">
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="inline-flex items-center gap-2 border border-[#2A0810]/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Back</span>
                  </button>
                  <button
                    type="submit"
                    className="btn-royal inline-flex items-center gap-2 bg-[#2A0810] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#FAF6F0] hover:bg-[#4A0E1C] cursor-pointer"
                  >
                    <span>Review Summary &amp; Message</span>
                    <ArrowRight className="h-3.5 w-3.5 text-[#DFC896]" />
                  </button>
                </div>
              </form>
            )}

            {step === 3 && activeRoom && previewPayload && (
              <div className="border border-[#2A0810]/12 bg-white p-6 sm:p-8 space-y-6">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#2A0810]">
                    3. Review Booking Summary &amp; WhatsApp Message
                  </h2>
                  <p className="mt-1 text-xs text-[#5E5154]">
                    {ENQUIRY_READY_NOTICE}
                  </p>
                </div>

                {formError && (
                  <div className="flex items-start gap-2 border border-rose-700/25 bg-rose-50 p-3.5 text-xs text-rose-900">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{formError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-4 border border-[#2A0810]/12 bg-[#FAF6F0] p-5 text-sm sm:grid-cols-2">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                      Room Category
                    </div>
                    <div className="mt-0.5 font-serif text-xl text-[#2A0810]">
                      {activeRoom.name}
                    </div>
                    <div className="text-xs text-[#5E5154]">
                      {unitsRequested} {unitsRequested === 1 ? "Room" : "Rooms"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                      Stay Dates
                    </div>
                    <div className="mt-0.5 font-medium text-[#2A0810]">
                      {formatDisplayDate(checkIn)} → {formatDisplayDate(checkOut)}
                    </div>
                    <div className="text-xs text-[#5E5154]">
                      {nights} {nights === 1 ? "Night" : "Nights"} · Arrival:{" "}
                      {arrivalTime}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                      Guest Details
                    </div>
                    <div className="mt-0.5 font-medium text-[#2A0810]">
                      {customerName}
                    </div>
                    <div className="text-xs text-[#5E5154]">{customerPhone}</div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-[#5E5154]">
                      Estimated Total
                    </div>
                    <div className="mt-0.5 font-serif text-xl text-[#2A0810]">
                      {selectedResult?.estimatedTotal !== null &&
                      selectedResult?.estimatedTotal !== undefined
                        ? formatINR(selectedResult.estimatedTotal)
                        : "Tariff on Request"}
                    </div>
                    <div className="text-xs text-[#5E5154]">
                      Final rate confirmed by hotel via WhatsApp
                    </div>
                  </div>
                </div>

                {/* Choose Hotel WhatsApp Desk */}
                <div>
                  <label className="mb-2 block text-[10.5px] font-semibold uppercase tracking-[0.18em] text-[#4A0E1C]">
                    Select Hotel WhatsApp Number
                  </label>
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                    {CONTACT_CONFIG.phones.map((line) => {
                      const active = selectedDeskWhatsapp === line.whatsapp;
                      return (
                        <button
                          key={line.whatsapp}
                          type="button"
                          onClick={() => setSelectedDeskWhatsapp(line.whatsapp)}
                          className={`border p-3 text-left text-xs transition-colors cursor-pointer ${
                            active
                              ? "border-[#C8A96A] bg-[#2A0810] text-[#FAF6F0]"
                              : "border-[#2A0810]/15 bg-white text-[#2A0810] hover:border-[#C8A96A]"
                          }`}
                        >
                          <div className="font-semibold">{line.display}</div>
                          <div
                            className={`text-[10px] ${
                              active ? "text-[#DFC896]" : "text-[#5E5154]"
                            }`}
                          >
                            {line.department}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Live WhatsApp Message Preview */}
                <div className="border border-[#2A0810]/12 bg-[#FAF6F0]/75 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7A5E2A]">
                    Prefilled WhatsApp Message Preview
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#2A0810]">
                    {previewPayload.message}
                  </pre>
                </div>

                <div className="flex items-start gap-2.5 border border-[#C8A96A]/40 bg-[#FAF6F0] p-4 text-xs leading-relaxed text-[#5E5154]">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#9C7E42]" />
                  <span>
                    Submitting generates a temporary reference ID and opens
                    WhatsApp directly. We never send messages automatically —
                    you review the text and tap <strong>Send</strong> inside
                    WhatsApp. Rooms are only confirmed once the hotel replies.
                  </span>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setStep(2)}
                    className="inline-flex items-center gap-2 border border-[#2A0810]/25 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2A0810] cursor-pointer"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>Edit Details</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSendWhatsappEnquiry}
                    className="btn-royal inline-flex items-center gap-2 bg-[#C8A96A] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#180409] hover:bg-[#DFC896] cursor-pointer"
                  >
                    <MessageCircle className="h-4 w-4 text-[#115E32]" />
                    <span>Open WhatsApp Enquiry</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* RIGHT STICKY SUMMARY PANEL */}
          <aside className="lg:col-span-4 lg:sticky lg:top-28 space-y-5">
            <div className="border border-[#C8A96A]/40 bg-[#1C050B] p-6 text-[#FAF6F0]">
              <p className="text-[10px] uppercase tracking-[0.26em] text-[#C8A96A]">
                Enquiry Summary
              </p>
              <h3 className="mt-1 font-serif text-2xl">Room Stay Enquiry</h3>

              <div className="mt-5 space-y-3 border-y border-[#C8A96A]/20 py-4 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#FAF6F0]/65 inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#C8A96A]" />
                    Check-In
                  </span>
                  <span className="font-medium">
                    {formatDisplayDate(checkIn)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#FAF6F0]/65 inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-[#C8A96A]" />
                    Check-Out
                  </span>
                  <span className="font-medium">
                    {formatDisplayDate(checkOut)}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#FAF6F0]/65 inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-[#C8A96A]" />
                    Arrival Time
                  </span>
                  <span className="font-medium">{arrivalTime}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#FAF6F0]/65">Duration</span>
                  <span className="font-medium">
                    {nights} {nights === 1 ? "Night" : "Nights"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[#FAF6F0]/65 inline-flex items-center gap-1.5">
                    <Users className="h-3.5 w-3.5 text-[#C8A96A]" />
                    Guests
                  </span>
                  <span className="font-medium">
                    {adults}A{children > 0 ? `, ${children}C` : ""} ·{" "}
                    {unitsRequested} {unitsRequested === 1 ? "Room" : "Rooms"}
                  </span>
                </div>
              </div>

              <div className="mt-4">
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#FAF6F0]/55">
                  Selected Room
                </div>
                <div className="mt-1 font-serif text-xl text-[#DFC896]">
                  {activeRoom ? activeRoom.name : "Not yet selected"}
                </div>
                <div className="mt-3 flex items-baseline justify-between border-t border-[#C8A96A]/20 pt-3">
                  <span className="text-xs text-[#FAF6F0]/70">
                    Estimated Price
                  </span>
                  <span className="font-serif text-xl text-[#FAF6F0]">
                    {selectedResult?.estimatedTotal !== null &&
                    selectedResult?.estimatedTotal !== undefined
                      ? formatINR(selectedResult.estimatedTotal)
                      : "Tariff on Request"}
                  </span>
                </div>
                <p className="mt-2 text-[10.5px] text-[#FAF6F0]/55">
                  Availability &amp; final booking are confirmed manually via
                  WhatsApp.
                </p>
              </div>
            </div>

            <div className="border border-[#2A0810]/12 bg-white p-5 text-xs text-[#5E5154] space-y-3">
              <p className="font-semibold uppercase tracking-[0.18em] text-[#2A0810]">
                Direct Call &amp; WhatsApp
              </p>
              <div className="space-y-1.5">
                {CONTACT_CONFIG.phones.map((p) => (
                  <a
                    key={p.whatsapp}
                    href={p.telHref}
                    className="flex items-center justify-between text-[#2A0810] hover:text-[#9C7E42]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Phone className="h-3.5 w-3.5 text-[#C8A96A]" />
                      {p.display}
                    </span>
                    <span className="text-[10px] text-[#8C7E80]">
                      {p.department}
                    </span>
                  </a>
                ))}
              </div>
              <a
                href={createQuickWhatsappUrl({
                  category: "room",
                  overrideNumber: selectedDeskWhatsapp,
                  label: "Room Booking Enquiry",
                  date: `${checkIn} to ${checkOut}`,
                  guests: `${adults} Adults${
                    children > 0 ? `, ${children} Children` : ""
                  }`,
                  details: activeRoom
                    ? `${activeRoom.name} (${unitsRequested} ${
                        unitsRequested === 1 ? "Room" : "Rooms"
                      })`
                    : undefined,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-[#2A0810]/20 px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-[#2A0810] hover:border-[#C8A96A]"
              >
                <MessageCircle className="h-3.5 w-3.5 text-[#1B8A4B]" />
                <span>Quick WhatsApp Chat</span>
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
