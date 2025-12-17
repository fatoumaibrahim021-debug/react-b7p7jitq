import { useState } from "react";
import { Card, CardContent } from "./components/ui/card";
import { Button } from "./components/ui/button";
import { motion } from "framer-motion";

const lessons = [ { id: 1, title: "Étape 1 : Introduction à Python", content: "Python est un langage simple et puissant. Il est utilisé en IA, web, data, automatisation.", example: "print('Bonjour le monde')", exercise: "Affiche ton prénom avec print()" }, { id: 2, title: "Étape 2 : Variables", content: "Les variables stockent des données.", example: "age = 25\nprint(age)", exercise: "Crée une variable nom et affiche-la" }, { id: 3, title: "Étape 3 : Conditions", content: "Les conditions permettent de prendre des décisions.", example: "age = 18\nif age >= 18:\n    print('Adulte')", exercise: "Teste si un nombre est positif" } ];

export default function PythonLearningApp() { const [step, setStep] = useState(0);

return ( <div className="min-h-screen bg-gray-50 p-6"> <motion.h1 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-3xl font-bold mb-6 text-center" > Apprendre Python pas à pas 🐍 </motion.h1>

<Card className="max-w-2xl mx-auto rounded-2xl shadow-lg">
    <CardContent className="p-6 space-y-4">
          <h2 className="text-xl font-semibold">{lessons[step].title}</h2>
                <p>{lessons[step].content}</p>

                      <div className="bg-black text-green-400 p-4 rounded-xl font-mono text-sm">
                              {lessons[step].example}
                                    </div>

                                          <div className="bg-blue-50 p-4 rounded-xl">
                                                  <strong>Exercice :</strong> {lessons[step].exercise}
                                                        </div>

                                                              <div className="flex justify-between">
                                                                      <Button
                                                                                disabled={step === 0}
                                                                                          onClick={() => setStep(step - 1)}
                                                                                                  >
                                                                                                            Précédent
                                                                                                                    </Button>
                                                                                                                            <Button
                                                                                                                                      disabled={step === lessons.length - 1}
                                                                                                                                                onClick={() => setStep(step + 1)}
                                                                                                                                                        >
                                                                                                                                                                  Suivant
                                                                                                                                                                          </Button>
                                                                                                                                                                                </div>
                                                                                                                                                                                    </CardContent>
                                                                                                                                                                                      </Card>
                                                                                                                                                                                      </div>

                                                                                                                                                                                      ); }