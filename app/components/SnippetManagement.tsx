"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Edit2, Trash2, Save, X } from "lucide-react";
import { HotelSnippet } from "@/lib/types";
import { motion, AnimatePresence } from "framer-motion";

interface SnippetFormData {
  topic: string;
  response: string;
  category: string;
  keywords: string;
}

const EMPTY_FORM: SnippetFormData = {
  topic: "",
  response: "",
  category: "",
  keywords: "",
};

const StackIcon = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g fill="none">
      <path
        d="M1 8.34944C1 7.31285 1 6.79455 1.15365 6.33311C1.28957 5.92492 1.5117 5.55074 1.80496 5.23595C2.13648 4.8801 2.59149 4.63191 3.50151 4.13554L7.26767 2.08127C8.82638 1.23107 9.60573 0.805964 10.2428 0.883876C10.7987 0.951865 11.3007 1.24983 11.6265 1.70532C12 2.22728 12 3.11503 12 4.89053V12.6506C12 13.6872 12 14.2054 11.8463 14.6669C11.7104 15.0751 11.4883 15.4493 11.195 15.764C10.8635 16.1199 10.4085 16.3681 9.49849 16.8645L5.73233 18.9187C4.17362 19.7689 3.39427 20.194 2.75721 20.1161C2.20129 20.0481 1.69935 19.7502 1.37346 19.2947C1 18.7727 1 17.885 1 16.1095V8.34944Z"
        fill="currentColor"
        opacity="0.7"
      />
      <path
        d="M6.5 9.84944C6.5 8.81285 6.5 8.29455 6.65365 7.83311C6.78957 7.42492 7.0117 7.05074 7.30496 6.73595C7.63648 6.3801 8.09149 6.13191 9.00151 5.63554L12.7677 3.58127C14.3264 2.73107 15.1057 2.30596 15.7428 2.38388C16.2987 2.45187 16.8007 2.74983 17.1265 3.20532C17.5 3.72728 17.5 4.61503 17.5 6.39053V14.1506C17.5 15.1872 17.5 15.7054 17.3463 16.1669C17.2104 16.5751 16.9883 16.9493 16.695 17.264C16.3635 17.6199 15.9085 17.8681 14.9985 18.3645L11.2323 20.4187C9.67362 21.2689 8.89427 21.694 8.25721 21.6161C7.70129 21.5481 7.19935 21.2502 6.87346 20.7947C6.5 20.2727 6.5 19.385 6.5 17.6095V9.84944Z"
        fill="currentColor"
        opacity="0.5"
      />
      <path
        d="M12 11.3494C12 10.3128 12 9.79455 12.1537 9.33311C12.2896 8.92492 12.5117 8.55074 12.805 8.23595C13.1365 7.8801 13.5915 7.63191 14.5015 7.13554L18.2677 5.08127C19.8264 4.23107 20.6057 3.80596 21.2428 3.88388C21.7987 3.95187 22.3007 4.24983 22.6265 4.70532C23 5.22728 23 6.11503 23 7.89053V15.6506C23 16.6872 23 17.2054 22.8463 17.6669C22.7104 18.0751 22.4883 18.4493 22.195 18.764C21.8635 19.1199 21.4085 19.3681 20.4985 19.8645L16.7323 21.9187C15.1736 22.7689 14.3943 23.194 13.7572 23.1161C13.2013 23.0481 12.6993 22.7502 12.3735 22.2947C12 21.7727 12 20.885 12 19.1095V11.3494Z"
        fill="currentColor"
      />
    </g>
  </svg>
);

const LoadingSpinner = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="16"
    height="16"
    viewBox="0 0 18 18"
    className="animate-spin"
  >
    <path
      d="M9,5c-.414,0-.75-.336-.75-.75V1.75c0-.414,.336-.75,.75-.75s.75,.336,.75,.75v2.5c0,.414-.336,.75-.75,.75Z"
      fill="currentColor"
    ></path>
    <path
      d="M12.359,6.391c-.192,0-.384-.073-.53-.22-.293-.293-.293-.768,0-1.061l1.768-1.768c.293-.293,.768-.293,1.061,0s.293,.768,0,1.061l-1.768,1.768c-.146,.146-.338,.22-.53,.22Z"
      opacity=".88"
      fill="currentColor"
    ></path>
    <path
      d="M16.25,9.75h-2.5c-.414,0-.75-.336-.75-.75s.336-.75,.75-.75h2.5c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75Z"
      opacity=".75"
      fill="currentColor"
    ></path>
    <path
      d="M14.126,14.876c-.192,0-.384-.073-.53-.22l-1.768-1.768c-.293-.293-.293-.768,0-1.061s.768-.293,1.061,0l1.768,1.768c.293,.293,.293,.768,0,1.061-.146,.146-.338,.22-.53,.22Z"
      opacity=".63"
      fill="currentColor"
    ></path>
    <path
      d="M9,17c-.414,0-.75-.336-.75-.75v-2.5c0-.414,.336-.75,.75-.75s.75,.336,.75,.75v2.5c0,.414-.336,.75-.75,.75Z"
      opacity=".5"
      fill="currentColor"
    ></path>
    <path
      d="M3.874,14.876c-.192,0-.384-.073-.53-.22-.293-.293-.293-.768,0-1.061l1.768-1.768c.293-.293,.768-.293,1.061,0s.293,.768,0,1.061l-1.768,1.768c-.146,.146-.338,.22-.53,.22Z"
      opacity=".38"
      fill="currentColor"
    ></path>
    <path
      d="M4.25,9.75H1.75c-.414,0-.75-.336-.75-.75s.336-.75,.75-.75h2.5c.414,0,.75,.336,.75,.75s-.336,.75-.75,.75Z"
      opacity=".25"
      fill="currentColor"
    ></path>
    <path
      d="M5.641,6.391c-.192,0-.384-.073-.53-.22l-1.768-1.768c-.293-.293-.293-.768,0-1.061s.768-.293,1.061,0l1.768,1.768c.293,.293,.293,.768,0,1.061-.146,.146-.338,.22-.53,.22Z"
      opacity=".13"
      fill="currentColor"
    ></path>
  </svg>
);

export function SnippetManagement() {
  const [isOpen, setIsOpen] = useState(false);
  const [snippets, setSnippets] = useState<HotelSnippet[]>([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [formData, setFormData] = useState<SnippetFormData>(EMPTY_FORM);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  const loadSnippets = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/snippets/list");
      if (response.ok) {
        const data = await response.json();
        setSnippets(data.snippets || []);
      }
    } catch (error) {
      console.error("Failed to load snippets:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadSnippets();
    }
  }, [isOpen]);

  const startEdit = (snippet: HotelSnippet) => {
    setEditingId(snippet.id);
    setFormData({
      topic: snippet.topic,
      response: snippet.response,
      category: snippet.category,
      keywords: snippet.keywords.join(", "),
    });
    setIsCreating(false);
  };

  const startCreate = () => {
    setIsCreating(true);
    setEditingId(null);
    setFormData(EMPTY_FORM);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setIsCreating(false);
    setFormData(EMPTY_FORM);
  };

  const saveSnippet = async () => {
    try {
      setIsSaving(true);
      const snippetData = {
        topic: formData.topic.trim(),
        response: formData.response.trim(),
        category: formData.category.trim(),
        keywords: formData.keywords
          .split(",")
          .map((k) => k.trim())
          .filter(Boolean),
      };

      const url = isCreating ? "/api/snippets/create" : `/api/snippets/update`;
      const method = "POST";
      const body = isCreating ? snippetData : { id: editingId, ...snippetData };

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (response.ok) {
        await loadSnippets();
        cancelEdit();
      }
    } catch (error) {
      console.error("Failed to save snippet:", error);
    } finally {
      setIsSaving(false);
    }
  };

  const deleteSnippet = async (id: string) => {
    try {
      const response = await fetch("/api/snippets/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });

      if (response.ok) {
        await loadSnippets();
      }
    } catch (error) {
      console.error("Failed to delete snippet:", error);
    }
    setDeleteId(null);
  };

  const isFormValid =
    formData.topic.trim() &&
    formData.response.trim() &&
    formData.category.trim();

  const SkeletonLoader = () => (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => (
        <Card key={i} className="border border-neutral-200">
          <CardContent className="p-4">
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <Skeleton className="h-4 w-48 mb-2 animate-pulse" />
                <div className="flex items-center gap-2 mb-2">
                  <Skeleton className="h-5 w-20 animate-pulse" />
                  <Skeleton className="h-4 w-16 animate-pulse" />
                </div>
              </div>
              <div className="flex gap-1">
                <Skeleton className="h-8 w-8 rounded-md animate-pulse" />
                <Skeleton className="h-8 w-8 rounded-md animate-pulse" />
              </div>
            </div>
            <Skeleton className="h-12 w-full mb-3 animate-pulse" />
            <div className="flex flex-wrap gap-1">
              <Skeleton className="h-5 w-16 rounded-full animate-pulse" />
              <Skeleton className="h-5 w-20 rounded-full animate-pulse" />
              <Skeleton className="h-5 w-14 rounded-full animate-pulse" />
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button
            variant="default"
            size="sm"
            className="gap-2 text-sm h-8 px-4 bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm"
          >
            <StackIcon />
            Manage Snippets
          </Button>
        </SheetTrigger>

        <SheetContent className="w-[700px] sm:w-[900px] bg-white">
          <SheetHeader className="pb-6">
            <SheetTitle className="text-xl text-black font-semibold">
              Snippet Management
            </SheetTitle>
            <SheetDescription className="text-sm text-neutral-600">
              View, create, edit, and delete response snippets
            </SheetDescription>
          </SheetHeader>

          <div className="flex flex-col space-y-6 h-[calc(100vh-120px)]">
            {/* Add New Button */}
            <div className="flex justify-between items-center flex-shrink-0">
              <h3 className="text-sm font-medium text-neutral-700">
                {snippets.length} snippet{snippets.length !== 1 ? "s" : ""}{" "}
                total
              </h3>
              <Button
                onClick={startCreate}
                size="sm"
                className="gap-2"
                disabled={isCreating || editingId !== null}
              >
                <Plus className="w-4 h-4" />
                Add Snippet
              </Button>
            </div>

            {/* Create/Edit Form */}
            <AnimatePresence>
              {(isCreating || editingId) && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex-shrink-0"
                >
                  <Card className="border border-primary/60 ">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-base">
                        {isCreating ? "Create New Snippet" : "Edit Snippet"}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="topic" className="text-xs">
                            Topic
                          </Label>
                          <Input
                            id="topic"
                            value={formData.topic}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                topic: e.target.value,
                              }))
                            }
                            placeholder="e.g., loud street noise"
                            className="text-sm"
                          />
                        </div>
                        <div>
                          <Label htmlFor="category" className="text-xs">
                            Category
                          </Label>
                          <Input
                            id="category"
                            value={formData.category}
                            onChange={(e) =>
                              setFormData((prev) => ({
                                ...prev,
                                category: e.target.value,
                              }))
                            }
                            placeholder="e.g., room_issues"
                            className="text-sm"
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="response" className="text-xs">
                          Response
                        </Label>
                        <Textarea
                          id="response"
                          value={formData.response}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              response: e.target.value,
                            }))
                          }
                          placeholder="Enter the response template..."
                          className="min-h-[100px] text-sm resize-none"
                        />
                      </div>

                      <div>
                        <Label htmlFor="keywords" className="text-xs">
                          Keywords (comma-separated)
                        </Label>
                        <Input
                          id="keywords"
                          value={formData.keywords}
                          onChange={(e) =>
                            setFormData((prev) => ({
                              ...prev,
                              keywords: e.target.value,
                            }))
                          }
                          placeholder="noise, street, loud, sleep"
                          className="text-sm"
                        />
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Button
                          onClick={saveSnippet}
                          size="sm"
                          disabled={!isFormValid || isSaving}
                          className="gap-2"
                        >
                          {isSaving ? (
                            <>
                              <LoadingSpinner />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save className="w-3 h-3" />
                              Save
                            </>
                          )}
                        </Button>
                        <Button
                          onClick={cancelEdit}
                          variant="outline"
                          size="sm"
                          className="gap-2"
                        >
                          <X className="w-3 h-3" />
                          Cancel
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Snippets List */}
            <div className="flex-1 min-h-0">
              <ScrollArea className="h-full">
                <div className="space-y-3 pr-4">
                  {loading ? (
                    <SkeletonLoader />
                  ) : snippets.length === 0 ? (
                    <div className="text-center py-8 text-sm text-neutral-500">
                      No snippets found. Create your first snippet above.
                    </div>
                  ) : (
                    snippets.map((snippet) => (
                      <motion.div
                        key={snippet.id}
                        layout
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="space-y-2"
                      >
                        <Card className="border border-neutral-200">
                          <CardContent className="p-4">
                            <div className="flex justify-between items-start mb-3">
                              <div className="flex-1">
                                <h4 className="font-medium text-sm text-neutral-900 mb-1">
                                  {snippet.topic}
                                </h4>
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge variant="outline" className="text-xs">
                                    {snippet.category}
                                  </Badge>
                                  <span className="text-xs text-neutral-500">
                                    Used {snippet.usage_count} times
                                  </span>
                                </div>
                              </div>
                              <div className="flex gap-1">
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => startEdit(snippet)}
                                  disabled={isCreating || editingId !== null}
                                  className="h-8 w-8 p-0"
                                >
                                  <Edit2 className="w-3 h-3" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => setDeleteId(snippet.id)}
                                  disabled={isCreating || editingId !== null}
                                  className="h-8 w-8 p-0 text-red-600 hover:text-red-700"
                                >
                                  <Trash2 className="w-3 h-3" />
                                </Button>
                              </div>
                            </div>

                            <p className="text-xs text-neutral-700 mb-3 leading-relaxed">
                              {snippet.response.length > 150
                                ? `${snippet.response.substring(0, 150)}...`
                                : snippet.response}
                            </p>

                            {snippet.keywords.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {snippet.keywords.map((keyword, idx) => (
                                  <Badge
                                    key={idx}
                                    variant="secondary"
                                    className="text-xs"
                                  >
                                    {keyword}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </CardContent>
                        </Card>
                      </motion.div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteId !== null} onOpenChange={() => setDeleteId(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete Snippet</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this snippet? This action cannot
              be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="gap-2">
            <Button variant="outline" onClick={() => setDeleteId(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => deleteId && deleteSnippet(deleteId)}
              className="bg-red-600 hover:bg-red-700"
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
