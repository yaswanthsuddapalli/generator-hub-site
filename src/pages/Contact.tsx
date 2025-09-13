import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Phone, Mail, MapPin, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    clientName: "",
    phone: "",
    alternatePhone: "",
    place: "",
    generatorKva: "",
    additionalRequirements: ""
  });
  const [startDate, setStartDate] = useState<Date>();
  const [endDate, setEndDate] = useState<Date>();
  const [numberOfDays, setNumberOfDays] = useState(0);

  // Calculate number of days when dates change
  const calculateDays = (start: Date | undefined, end: Date | undefined) => {
    if (start && end) {
      const timeDiff = end.getTime() - start.getTime();
      const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1; // +1 to include both start and end dates
      setNumberOfDays(Math.max(0, dayDiff));
    } else {
      setNumberOfDays(0);
    }
  };

  const handleStartDateChange = (date: Date | undefined) => {
    setStartDate(date);
    calculateDays(date, endDate);
  };

  const handleEndDateChange = (date: Date | undefined) => {
    setEndDate(date);
    calculateDays(startDate, date);
  };

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!formData.clientName || !formData.phone || !formData.place || !startDate || !endDate || !formData.generatorKva) {
    toast({
      title: "Validation Error",
      description: "Please fill in all required fields.",
      variant: "destructive"
    });
    return;
  }

  const payload = {
    ...formData,
    startDate: startDate?.toISOString(),
    endDate: endDate?.toISOString(),
    numberOfDays
  };

  try {
    const response = await fetch("https://script.google.com/macros/s/AKfycbxQvQYXHvAu0IqkGKrvgZxQ-ja6aQLSZclDfFOLciAMGCzmp8ccD2UE_H0jlAw1fMfyBg/exec", {
      method: "POST",
      mode: "no-cors", // Google Apps Script doesn’t support CORS
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    toast({
      title: "Enquiry Submitted Successfully!",
      description: "We'll contact you within 2 hours with a detailed quote.",
      variant: "default"
    });
  } catch (error) {
    toast({
      title: "Submission Failed",
      description: "Something went wrong. Please try again.",
      variant: "destructive"
    });
    console.error("Error:", error);
  }
};

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-subtle py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="hero-text text-4xl md:text-5xl mb-6 text-foreground">
            Get Your Generator Quote
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Fill out our enquiry form and receive a customized quote within 2 hours. Our experts 
            will help you find the perfect power solution for your needs.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="text-2xl text-foreground">Generator Rental Enquiry</CardTitle>
                  <p className="text-muted-foreground">Please provide your requirements for an accurate quote</p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="clientName">Client Name *</Label>
                        <Input
                          id="clientName"
                          value={formData.clientName}
                          onChange={(e) => setFormData({...formData, clientName: e.target.value})}
                          placeholder="Enter your full name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => setFormData({...formData, phone: e.target.value})}
                          placeholder="98765 43210"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="alternatePhone">Alternate Phone</Label>
                        <Input
                          id="alternatePhone"
                          type="tel"
                          value={formData.alternatePhone}
                          onChange={(e) => setFormData({...formData, alternatePhone: e.target.value})}
                          placeholder="Optional alternate number"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="place">Location/Place *</Label>
                        <Input
                          id="place"
                          value={formData.place}
                          onChange={(e) => setFormData({...formData, place: e.target.value})}
                          placeholder="City, Area, or specific location"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="space-y-2">
                        <Label>Start Date *</Label>
                        <Popover>
                          <PopoverTrigger>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !startDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {startDate ? format(startDate, "PPP") : "Select start date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={startDate}
                              onSelect={handleStartDateChange}
                              initialFocus
                              className="pointer-events-auto"
                              disabled={(date) => date < new Date()}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <Label>End Date *</Label>
                        <Popover>
                          <PopoverTrigger>
                            <Button
                              variant="outline"
                              className={cn(
                                "w-full justify-start text-left font-normal",
                                !endDate && "text-muted-foreground"
                              )}
                            >
                              <CalendarIcon className="mr-2 h-4 w-4" />
                              {endDate ? format(endDate, "PPP") : "Select end date"}
                            </Button>
                          </PopoverTrigger>
                          <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                              mode="single"
                              selected={endDate}
                              onSelect={handleEndDateChange}
                              initialFocus
                              className="pointer-events-auto"
                              disabled={(date) => date < (startDate || new Date())}
                            />
                          </PopoverContent>
                        </Popover>
                      </div>

                      <div className="space-y-2">
                        <Label>No. of Days</Label>
                        <div className="flex items-center justify-center h-10 px-3 bg-muted rounded-md">
                          <span className="text-lg font-semibold text-primary">{numberOfDays}</span>
                          <span className="text-sm text-muted-foreground ml-1">days</span>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="generatorKva">Generator KVA Required *</Label>
                      <Select onValueChange={(value) => setFormData({...formData, generatorKva: value})}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select generator capacity" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="5-kva">5 KVA - Small Appliances/Home</SelectItem>
                          <SelectItem value="10-kva">10 KVA - Small Offices</SelectItem>
                          <SelectItem value="15-kva">15 KVA - Small Events</SelectItem>
                          <SelectItem value="20-kva">20 KVA - Medium Events/Offices</SelectItem>
                          <SelectItem value="30-kva">30 KVA - Large Events</SelectItem>
                          <SelectItem value="50-kva">50 KVA - Small Commercial</SelectItem>
                          <SelectItem value="75-kva">75 KVA - Medium Commercial</SelectItem>
                          <SelectItem value="100-kva">100 KVA - Large Commercial</SelectItem>
                          <SelectItem value="125-kva">125 KVA - Industrial</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="additionalRequirements">Additional Requirements and way of use</Label>
                      <Textarea
                        id="additionalRequirements"
                        value={formData.additionalRequirements}
                        onChange={(e) => setFormData({...formData, additionalRequirements: e.target.value})}
                        placeholder="Any specific requirements, special conditions, or questions..."
                        rows={4}
                      />
                    </div>

                    <Button type="submit" size="lg" className="w-full">
                      Submit Enquiry & Get Quote
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Contact Info & Map */}
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <Phone className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Phone</p>
                      <p className="text-muted-foreground">+91 7989706474</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Mail className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Email</p>
                      <p className="text-muted-foreground">ajpowerrentals@gmail.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <MapPin className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Address</p>
                      <p className="text-muted-foreground">
                        AJ Power Rentals<br />
                        Venkata Reddy Nagar<br />
                        Nellore, Andhra Pradesh 524004
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-3">
                    <Clock className="h-5 w-5 text-primary mt-1" />
                    <div>
                      <p className="font-medium text-foreground">Business Hours</p>
                      <p className="text-muted-foreground">
                        Mon - Sat: 8:00 AM - 8:00 PM<br />
                        Sunday: 9:00 AM - 6:00 PM<br />
                        <span className="text-primary font-medium">24/7 Emergency Support</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-xl text-foreground">Quick Response Promise</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-muted-foreground">Quote within 2 hours</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-muted-foreground">Site visit if required</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-muted-foreground">Same-day delivery available</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <span className="text-muted-foreground">24/7 technical support</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Google Maps Embed */}
<Card>
  <CardHeader>
    <CardTitle className="text-xl text-foreground">Find Us</CardTitle>
  </CardHeader>
  <CardContent className="p-0">
    <div className="w-full h-64 rounded-b-lg overflow-hidden">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3864.366810258885!2d79.94378508125233!3d14.406005990371396!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a4cf339b3d47e47%3A0x1223ba3e719f450b!2sAnjaneyulu%20Generator%20Suppliers!5e0!3m2!1sen!2sin!4v1757750188586!5m2!1sen!2sin"
        width="100%"
        height="100%"
        style={{ border: 0 }}
        allowFullScreen={true}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  </CardContent>
</Card>

            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;