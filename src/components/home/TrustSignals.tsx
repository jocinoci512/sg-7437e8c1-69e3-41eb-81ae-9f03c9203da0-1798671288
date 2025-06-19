
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Users, Globe, CheckCircle } from "lucide-react";

export default function TrustSignals() {
  const stats = [
    { icon: Globe, label: "Cryptocurrencies Tracked", value: "900+" },
    { icon: Users, label: "Global Clients", value: "500+" },
    { icon: Shield, label: "Compliance Solutions", value: "24/7" },
    { icon: CheckCircle, label: "Years of Experience", value: "10+" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto max-w-7xl px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Badge variant="outline" className="mb-4">
            Trusted by Industry Leaders
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Powered by Mastercard
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            As part of the Mastercard family since 2021, CipherTrace combines cutting-edge technology 
            with global financial expertise to secure the crypto economy.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="text-center">
              <CardContent className="pt-6">
                <stat.icon className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-slate-900 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-slate-600">
                  {stat.label}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex flex-col md:flex-row items-center justify-center space-y-6 md:space-y-0 md:space-x-12">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-red-600 rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">M</span>
            </div>
            <span className="text-lg font-semibold text-slate-700">Mastercard Company</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <Shield className="h-8 w-8 text-green-600" />
            <span className="text-sm text-slate-600">SSL Secured & Encrypted</span>
          </div>
          
          <div className="flex items-center space-x-4">
            <CheckCircle className="h-8 w-8 text-blue-600" />
            <span className="text-sm text-slate-600">GDPR Compliant</span>
          </div>
        </div>
      </div>
    </section>
  );
}
