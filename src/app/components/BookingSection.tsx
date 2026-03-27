import { useState } from "react";
import { Calendar } from "./ui/calendar";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Calendar as CalendarIcon, Clock } from "lucide-react";
import { toast } from "sonner";

export function BookingSection() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [formData, setFormData] = useState({
    parentName: "",
    email: "",
    phone: "",
    childName: "",
    childAge: "",
    supportType: "",
    notes: ""
  });

  const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "12:00 PM",
    "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !selectedTime) {
      toast.error("Please select a date and time");
      return;
    }
    if (!formData.parentName || !formData.email || !formData.childName) {
      toast.error("Please fill in all required fields");
      return;
    }
    toast.success("Appointment request submitted! We'll contact you soon to confirm.");
    // Reset form
    setFormData({
      parentName: "",
      email: "",
      phone: "",
      childName: "",
      childAge: "",
      supportType: "",
      notes: ""
    });
    setSelectedTime("");
  };

  return (
    <section id="booking" className="py-16 md:py-24 bg-gradient-to-b from-white to-sky-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl mb-4 text-gray-900">Schedule a Consultation</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Book a free initial consultation to discuss your child's needs and how I can help
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <form onSubmit={handleSubmit}>
            <div className="grid md:grid-cols-2 gap-8">
              {/* Calendar Section */}
              <Card className="border border-gray-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-gray-900">
                    <CalendarIcon className="w-5 h-5 text-sky-600" />
                    Select Date & Time
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    disabled={(date) => date < new Date() || date.getDay() === 0 || date.getDay() === 6}
                    className="rounded-md border"
                  />
                  
                  <div>
                    <Label className="flex items-center gap-2 mb-2">
                      <Clock className="w-4 h-4 text-sky-600" />
                      Available Time Slots
                    </Label>
                    <div className="grid grid-cols-2 gap-2">
                      {timeSlots.map((time) => (
                        <Button
                          key={time}
                          type="button"
                          variant={selectedTime === time ? "default" : "outline"}
                          className={selectedTime === time ? "bg-sky-600 hover:bg-sky-700" : ""}
                          onClick={() => setSelectedTime(time)}
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Form Section */}
              <Card className="border border-gray-200">
                <CardHeader>
                  <CardTitle className="text-gray-900">Your Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="parentName">Parent/Guardian Name *</Label>
                    <Input
                      id="parentName"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      placeholder="Your name"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="childName">Child's Name *</Label>
                      <Input
                        id="childName"
                        value={formData.childName}
                        onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                        placeholder="Child's name"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="childAge">Child's Age</Label>
                      <Input
                        id="childAge"
                        type="number"
                        value={formData.childAge}
                        onChange={(e) => setFormData({ ...formData, childAge: e.target.value })}
                        placeholder="Age"
                      />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="supportType">Type of Support Needed</Label>
                    <Select value={formData.supportType} onValueChange={(value) => setFormData({ ...formData, supportType: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a service" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="assessment">Assessment & Evaluation</SelectItem>
                        <SelectItem value="iep">IEP Development</SelectItem>
                        <SelectItem value="tutoring">In-Home Tuition</SelectItem>
                        <SelectItem value="placement">School Placement Support</SelectItem>
                        <SelectItem value="behavioral">Behavioral Support</SelectItem>
                        <SelectItem value="social">Social & Emotional Development</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label htmlFor="notes">Additional Notes</Label>
                    <Textarea
                      id="notes"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      placeholder="Tell us more about your child's needs..."
                      rows={3}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-sky-600 hover:bg-sky-700 text-lg py-6">
                    Schedule Consultation
                  </Button>
                </CardContent>
              </Card>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
