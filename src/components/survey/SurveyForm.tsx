"use client";

import { useState, useMemo, useEffect, useCallback } from 'react';
import { useForm, Controller, useFormContext, FormProvider } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Star } from 'lucide-react';

import { surveyQuestions, Question as QuestionType, countries, departments } from '@/lib/survey-questions';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { submitSurvey } from '@/app/actions';
import CompletionScreen from './CompletionScreen';

// --- Question Field Components ---

function UserInfoFields() {
    const { control, watch, setValue } = useFormContext();
    const selectedCountry = watch('userInfo.country');
    
    const [departmentOptions, setDepartmentOptions] = useState<string[]>([]);

    useEffect(() => {
        if (selectedCountry && departments[selectedCountry]) {
            setDepartmentOptions(departments[selectedCountry]);
            setValue('userInfo.department', '');
        } else {
            setDepartmentOptions([]);
        }
    }, [selectedCountry, setValue]);


    return (
        <div className="space-y-6">
            <FormField name="userInfo.email" control={control} render={({ field }) => (
                <FormItem>
                    <FormLabel>Correo Electrónico</FormLabel>
                    <FormControl><Input placeholder="juan.perez@empresa.com" {...field} value={field.value ?? ''} /></FormControl>
                    <FormMessage />
                </FormItem>
            )} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <FormField name="userInfo.country" control={control} render={({ field }) => (
                    <FormItem>
                        <FormLabel>País</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value ?? ''}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Seleccione un país" /></SelectTrigger></FormControl>
                            <SelectContent>{countries.map(c => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
                <FormField name="userInfo.department" control={control} render={({ field }) => (
                     <FormItem>
                        <FormLabel>Departamento</FormLabel>
                        <Select onValueChange={field.onChange} value={field.value ?? ''} disabled={!selectedCountry}>
                            <FormControl><SelectTrigger><SelectValue placeholder="Seleccione un departamento" /></SelectTrigger></FormControl>
                            <SelectContent>{departmentOptions.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                )} />
            </div>
        </div>
    );
}

function RatingField({ name, options }: { name: string, options: string[] }) {
    const { control } = useFormContext();
    const [hoverValue, setHoverValue] = useState(0);

    return (
        <FormField control={control} name={name} render={({ field }) => (
            <FormItem>
                <FormControl>
                    <div className="flex items-center gap-2" onMouseLeave={() => setHoverValue(0)}>
                        {options.map((value) => {
                            const ratingValue = parseInt(value, 10);
                            return (
                                <button type="button" key={ratingValue} onClick={() => field.onChange(ratingValue)} onMouseEnter={() => setHoverValue(ratingValue)}
                                    className="focus:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-full p-1 transition-transform duration-200 hover:scale-110 active:scale-95">
                                    <Star className={cn("w-10 h-10 transition-colors duration-200", (hoverValue || field.value || 0) >= ratingValue ? "text-primary fill-primary" : "text-muted-foreground/30")} />
                                </button>
                            );
                        })}
                    </div>
                </FormControl>
                <FormMessage className="pt-2" />
            </FormItem>
        )} />
    );
}

function SingleChoiceField({ name, options }: { name: string, options: string[] }) {
    return (
        <FormField control={useFormContext().control} name={name} render={({ field }) => (
            <FormItem className="space-y-3">
                <FormControl>
                    <RadioGroup onValueChange={field.onChange} value={field.value ?? ''} className="flex flex-col space-y-2">
                        {options.map((option) => (
                            <FormItem key={option} className="flex items-center space-x-3 space-y-0">
                                <FormControl><RadioGroupItem value={option} /></FormControl>
                                <FormLabel className="font-normal text-base cursor-pointer">{option}</FormLabel>
                            </FormItem>
                        ))}
                    </RadioGroup>
                </FormControl>
                <FormMessage />
            </FormItem>
        )} />
    );
}

function MultipleChoiceField({ name, options }: { name: string, options: string[] }) {
    return (
        <FormField control={useFormContext().control} name={name} render={({ field }) => (
            <FormItem className="space-y-3">
                {options.map((item) => (
                    <FormField key={item} control={useFormContext().control} name={name} render={({ field }) => (
                        <FormItem key={item} className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                                <Checkbox checked={field.value?.includes(item)} onCheckedChange={(checked) => {
                                    return checked ? field.onChange([...(field.value || []), item]) : field.onChange(field.value?.filter((value: string) => value !== item));
                                }} />
                            </FormControl>
                            <FormLabel className="font-normal text-base cursor-pointer">{item}</FormLabel>
                        </FormItem>
                    )} />
                ))}
                <FormMessage />
            </FormItem>
        )} />
    );
}

function TextField({ name }: { name: string }) {
    return (
        <FormField control={useFormContext().control} name={name} render={({ field }) => (
            <FormItem>
                <FormControl><Textarea placeholder="Tu respuesta..." className="min-h-[120px]" {...field} value={field.value ?? ''} /></FormControl>
                <FormMessage />
            </FormItem>
        )} />
    );
}

function QuestionRenderer({ question }: { question: QuestionType }) {
    switch (question.type) {
        case 'userInfo': return <UserInfoFields />;
        case 'rating': return <RatingField name={question.id} options={question.options!} />;
        case 'single-choice': return <SingleChoiceField name={question.id} options={question.options!} />;
        case 'multiple-choice': return <MultipleChoiceField name={question.id} options={question.options!} />;
        case 'text': return <TextField name={question.id} />;
        default: return <p>Tipo de pregunta desconocido</p>;
    }
}

// --- Main Survey Component ---

export default function SurveyForm() {
    const [currentStep, setCurrentStep] = useState(0);
    const [answers, setAnswers] = useState<any>({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isFinished, setIsFinished] = useState(false);
    const [direction, setDirection] = useState(1);
    const [history, setHistory] = useState([0]);

    const { toast } = useToast();
    const currentQuestion = surveyQuestions[currentStep];

    const form = useForm({
        resolver: zodResolver(z.object({ [currentQuestion.id]: currentQuestion.schema })),
        defaultValues: answers,
        mode: 'onChange',
    });

    const totalQuestions = surveyQuestions.filter(q => {
        // This logic is a bit tricky, we try to estimate total questions
        if (q.id === 'noPurchaseReasonMall' && answers.madePurchase !== 'No') return false;
        if (q.id === 'purchaseCategories' && answers.consideringPurchase !== 'Sí') return false;
        if (q.id === 'noVisitReason' && answers.visitedMall !== 'No') return false;
        if (q.id === 'madePurchase' && answers.visitedMall !== 'Sí') return false;
        if (q.id === 'purchaseCategory' && answers.madePurchase !== 'Sí') return false;
        return true;
    }).length;
    
    const progress = useMemo(() => ((history.length) / totalQuestions) * 100, [history.length, totalQuestions]);

    const findNextStep = useCallback((currentAnswers: any, step: number) => {
        const question = surveyQuestions[step];
        if (!question) return -1;

        const answerValue = currentAnswers[question.id];

        if (question.next) {
            const nextQuestionId = question.next(answerValue);
            if (nextQuestionId) {
                return surveyQuestions.findIndex(q => q.id === nextQuestionId);
            }
        }
        
        if (step + 1 < surveyQuestions.length) {
            // Default to next question if no branching logic, or branch leads to null
             if (question.next && question.next(answerValue) === null) {
                return -1; // End of survey
            }
            return step + 1;
        }
        
        return -1; // Indicates survey completion
    }, []);

    const handleNext = (data: any) => {
        setDirection(1);
        const newAnswers = { ...answers, ...data };
        setAnswers(newAnswers);

        const nextStep = findNextStep(newAnswers, currentStep);

        if (nextStep !== -1) {
            setCurrentStep(nextStep);
            setHistory([...history, nextStep]);
            form.reset(newAnswers);
        } else {
            setIsSubmitting(true);
            submitSurvey(newAnswers).then(res => {
                if (res.success) setIsFinished(true);
                else toast({ title: "Error", description: "Algo salió mal.", variant: "destructive" });
            }).finally(() => setIsSubmitting(false));
        }
    };

    const handleBack = () => {
        if (history.length > 1) {
            setDirection(-1);
            const newHistory = [...history];
            newHistory.pop();
            setCurrentStep(newHistory[newHistory.length - 1]);
            setHistory(newHistory);
        }
    };

    if (isFinished) return <CompletionScreen />;

    const isLastQuestion = () => {
         const nextStep = findNextStep(form.getValues(), currentStep);
         return nextStep === -1;
    }

    const variants = {
        enter: (dir: number) => ({ x: dir > 0 ? 30 : -30, opacity: 0 }),
        center: { zIndex: 1, x: 0, opacity: 1 },
        exit: (dir: number) => ({ zIndex: 0, x: dir < 0 ? 30 : -30, opacity: 0 }),
    };

    return (
        <FormProvider {...form}>
            <Card className="w-full shadow-xl shadow-primary/5 border-primary/20">
                <div className="p-6 border-b space-y-2">
                    <Progress value={progress} className="h-2" />
                    <p className="text-xs text-muted-foreground text-center">Pregunta {history.length} de {totalQuestions}</p>
                </div>
                <form onSubmit={form.handleSubmit(handleNext)} className="overflow-hidden relative min-h-[400px]">
                    <AnimatePresence initial={false} custom={direction} mode="wait">
                        <motion.div key={currentStep} custom={direction} variants={variants} initial="enter" animate="center" exit="exit"
                            transition={{ x: { type: "spring", stiffness: 300, damping: 30 }, opacity: { duration: 0.2 } }}
                            className="w-full absolute">
                            <CardHeader>
                                <CardTitle className="text-2xl font-bold">{currentQuestion.question}</CardTitle>
                                {currentQuestion.description && <CardDescription>{currentQuestion.description}</CardDescription>}
                            </CardHeader>
                            <CardContent>
                                <QuestionRenderer question={currentQuestion} />
                            </CardContent>
                        </motion.div>
                    </AnimatePresence>
                </form>
                 <CardFooter className="flex justify-between mt-8 pt-6 border-t">
                    <Button type="button" variant="outline" onClick={handleBack} disabled={history.length <= 1}>Atrás</Button>
                    <Button type="button" onClick={form.handleSubmit(handleNext)} className="bg-accent hover:bg-accent/90 text-accent-foreground" disabled={isSubmitting}>
                        {isSubmitting ? "Enviando..." : isLastQuestion() ? "Finalizar" : "Siguiente"}
                    </Button>
                </CardFooter>
            </Card>
        </FormProvider>
    );
}
