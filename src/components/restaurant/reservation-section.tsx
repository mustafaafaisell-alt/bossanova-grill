"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, Check, Loader2, MapPin, Phone, Mail } from "lucide-react";
import { format } from "date-fns";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

const timeSlots = [
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
  "22:00",
];

const guestOptions = [
  { value: "1", label: "1 guest" },
  { value: "2", label: "2 guests" },
  { value: "3", label: "3 guests" },
  { value: "4", label: "4 guests" },
  { value: "5", label: "5 guests" },
  { value: "6", label: "6 guests" },
  { value: "7-8", label: "7–8 guests" },
  { value: "9-10", label: "9–10 guests" },
  { value: "10+", label: "10+ guests" },
];

export function ReservationSection() {
  const [date, setDate] = useState<Date>();
  const [guests, setGuests] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [specialRequests, setSpecialRequests] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);

    // Show success toast
    toast.success("Reservation Confirmed!", {
      description:
        "Demo mode: This request would be sent to BOSSA NOVA Grill via email. In production, a confirmation would be sent to " +
        email +
        ".",
      duration: 6000,
    });

    // Reset form
    setDate(undefined);
    setGuests("");
    setTime("");
    setName("");
    setEmail("");
    setPhone("");
    setSpecialRequests("");
  };

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  return (
    <section
      id="reservation"
      className="py-20 sm:py-24 px-4 bg-white/[0.02] dark:bg-white/[0.02]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left - Info */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-amber-500 text-sm font-semibold tracking-wider uppercase">
              Reservations
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2 mb-4">
              Secure Your{" "}
              <span className="text-amber-500">Table</span>
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md">
              Reserve online and receive confirmation within 60 minutes. No
              credit card required.
            </p>

            {/* Info Cards */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white/[0.03] dark:bg-white/[0.03] border border-white/[0.06] dark:border-white/[0.06] rounded-xl p-4 hover:shadow-lg hover:shadow-amber-500/5 hover:border-amber-500/15 hover:-translate-y-0.5 transition-all duration-300">
                <div className="size-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                  <CalendarIcon className="size-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Opening Hours</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">
                    Tuesday – Sunday: 18:00 – 23:00
                  </p>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">Monday: Closed</p>
                </div>
              </div>
              <a
                href="https://maps.google.com/?q=Hohlstrasse+18+8004+Zurich"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 bg-white/[0.03] dark:bg-white/[0.03] border border-white/[0.06] dark:border-white/[0.06] rounded-xl p-4 hover:shadow-lg hover:shadow-amber-500/5 hover:border-amber-500/15 hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="size-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                  <MapPin className="size-5" />
                </div>
                <div>
                  <h4 className="font-semibold text-sm">Location</h4>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-0.5">
                    Hohlstrasse 18, 8004 Zurich
                  </p>
                  <p className="text-amber-500/70 text-xs mt-0.5">
                    Click for directions →
                  </p>
                </div>
              </a>
              <div className="space-y-3">
                <a
                  href="tel:+41440001234"
                  className="group flex items-start gap-4 bg-white/[0.03] dark:bg-white/[0.03] border border-white/[0.06] dark:border-white/[0.06] rounded-xl p-4 hover:shadow-lg hover:shadow-amber-500/5 hover:border-amber-500/15 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="size-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                    <Phone className="size-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Call Us</h4>
                    <p className="text-amber-500 text-sm mt-0.5 font-medium">+41 44 000 1234</p>
                    <p className="text-gray-500 dark:text-gray-400 text-[11px] mt-0.5">
                      Tap to call on mobile
                    </p>
                  </div>
                </a>
                <a
                  href="mailto:info@bossanovagrill.ch"
                  className="group flex items-start gap-4 bg-white/[0.03] dark:bg-white/[0.03] border border-white/[0.06] dark:border-white/[0.06] rounded-xl p-4 hover:shadow-lg hover:shadow-amber-500/5 hover:border-amber-500/15 hover:-translate-y-0.5 transition-all duration-300"
                >
                  <div className="size-10 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
                    <Mail className="size-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm">Email</h4>
                    <p className="text-amber-500 text-sm mt-0.5">info@bossanovagrill.ch</p>
                  </div>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <div className="bg-white/[0.03] dark:bg-white/[0.03] border border-white/[0.06] dark:border-white/[0.06] rounded-2xl p-6 sm:p-8 backdrop-blur-sm shadow-xl shadow-black/5 dark:shadow-black/20">
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <h3 className="text-lg font-bold mb-1">Book Your Table</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">
                    Free cancellation up to 2 hours before your reservation.
                  </p>
                </div>

                {/* Name & Email */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-xs">
                      Full Name <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="name"
                      placeholder="John Doe"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="h-10 bg-white/[0.04] dark:bg-white/[0.04] border-white/10 dark:border-white/10 text-sm rounded-lg"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs">
                      Email <span className="text-red-400">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="h-10 bg-white/[0.04] dark:bg-white/[0.04] border-white/10 dark:border-white/10 text-sm rounded-lg"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="phone" className="text-xs">
                    Phone (optional)
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="+41 76 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="h-10 bg-white/[0.04] dark:bg-white/[0.04] border-white/10 dark:border-white/10 text-sm rounded-lg"
                  />
                </div>

                {/* Date & Guests */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-xs">
                      Date <span className="text-red-400">*</span>
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={cn(
                            "w-full h-10 justify-start text-left font-normal text-sm rounded-lg",
                            "bg-white/[0.04] dark:bg-white/[0.04] border-white/10 dark:border-white/10 hover:bg-white/[0.08]",
                            !date && "text-gray-500"
                          )}
                        >
                          <CalendarIcon className="mr-2 size-4 text-gray-500" />
                          {date ? format(date, "MMM d, yyyy") : "Pick a date"}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(d) => d < today || d.getDay() === 1}
                          className="rounded-lg"
                        />
                      </PopoverContent>
                    </Popover>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs">
                      Guests <span className="text-red-400">*</span>
                    </Label>
                    <Select value={guests} onValueChange={setGuests}>
                      <SelectTrigger className="w-full h-10 bg-white/[0.04] dark:bg-white/[0.04] border-white/10 dark:border-white/10 text-sm rounded-lg">
                        <SelectValue placeholder="Select guests" />
                      </SelectTrigger>
                      <SelectContent>
                        {guestOptions.map((opt) => (
                          <SelectItem key={opt.value} value={opt.value}>
                            {opt.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Time */}
                <div className="space-y-2">
                  <Label className="text-xs">
                    Time <span className="text-red-400">*</span>
                  </Label>
                  <Select value={time} onValueChange={setTime}>
                    <SelectTrigger className="w-full h-10 bg-white/[0.04] dark:bg-white/[0.04] border-white/10 dark:border-white/10 text-sm rounded-lg">
                      <SelectValue placeholder="Select time" />
                    </SelectTrigger>
                    <SelectContent>
                      {timeSlots.map((slot) => (
                        <SelectItem key={slot} value={slot}>
                          {slot}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Special Requests */}
                <div className="space-y-2">
                  <Label htmlFor="requests" className="text-xs">
                    Special Requests
                  </Label>
                  <textarea
                    id="requests"
                    placeholder="Birthday celebration, dietary requirements, seating preference..."
                    value={specialRequests}
                    onChange={(e) => setSpecialRequests(e.target.value)}
                    rows={3}
                    className="flex w-full min-w-0 rounded-lg border border-white/10 dark:border-white/10 bg-white/[0.04] dark:bg-white/[0.04] px-3 py-2 text-sm shadow-xs placeholder:text-gray-500 focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] outline-none resize-none"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={isSubmitting || !date || !guests || !time || !name || !email}
                  className="w-full h-11 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-xl shadow-lg shadow-amber-600/20 hover:shadow-amber-500/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="size-4 animate-spin mr-2" />
                      Reserving...
                    </>
                  ) : (
                    <>
                      <Check className="size-4 mr-2" />
                      Reserve Now
                    </>
                  )}
                </Button>

                <p className="text-[11px] text-gray-500 text-center">
                  Demo mode — no data is sent. In production, this would email the
                  restaurant directly. No credit card required.
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
