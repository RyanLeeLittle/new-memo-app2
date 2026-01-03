"use client";

import { useState, useEffect } from "react";
import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { PlusCircle, Edit, Trash2, LogOut } from "lucide-react";

interface Memo {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export default function HomePage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [memos, setMemos] = useState<Memo[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [editingMemo, setEditingMemo] = useState<Memo | null>(null);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/signin");
    }
  }, [status, router]);

  useEffect(() => {
    if (status === "authenticated") {
      fetchMemos();
    }
  }, [status]);

  const fetchMemos = async () => {
    try {
      const response = await fetch("/api/memos");
      if (response.ok) {
        const data = await response.json();
        setMemos(data);
      }
    } catch (error) {
      console.error("메모 조회 오류:", error);
    }
  };

  const handleCreateMemo = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/memos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (response.ok) {
        setTitle("");
        setContent("");
        setIsCreateDialogOpen(false);
        fetchMemos();
      } else {
        const data = await response.json();
        setError(data.error || "메모 생성 중 오류가 발생했습니다.");
      }
    } catch (error) {
      setError("메모 생성 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleUpdateMemo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMemo) return;

    setError("");
    setIsLoading(true);

    try {
      const response = await fetch(`/api/memos/${editingMemo.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ title, content }),
      });

      if (response.ok) {
        setTitle("");
        setContent("");
        setEditingMemo(null);
        setIsEditDialogOpen(false);
        fetchMemos();
      } else {
        const data = await response.json();
        setError(data.error || "메모 수정 중 오류가 발생했습니다.");
      }
    } catch (error) {
      setError("메모 수정 중 오류가 발생했습니다.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteMemo = async (id: string) => {
    if (!confirm("정말로 이 메모를 삭제하시겠습니까?")) return;

    try {
      const response = await fetch(`/api/memos/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        fetchMemos();
      } else {
        const data = await response.json();
        alert(data.error || "메모 삭제 중 오류가 발생했습니다.");
      }
    } catch (error) {
      alert("메모 삭제 중 오류가 발생했습니다.");
    }
  };

  const openEditDialog = (memo: Memo) => {
    setEditingMemo(memo);
    setTitle(memo.title);
    setContent(memo.content);
    setIsEditDialogOpen(true);
  };

  const handleLogout = async () => {
    try {
      // 로그아웃 처리
      await signOut({ 
        callbackUrl: "/auth/signin",
        redirect: false 
      });
      // 명시적으로 로그인 페이지로 이동
      window.location.href = "/auth/signin";
    } catch (error) {
      console.error("로그아웃 오류:", error);
      // 에러가 발생해도 로그인 페이지로 이동
      window.location.href = "/auth/signin";
    }
  };

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-lg">로딩 중...</p>
      </div>
    );
  }

  if (status !== "authenticated") {
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">메모 앱</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">
              {session.user?.email}
            </span>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="w-4 h-4 mr-2" />
              로그아웃
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold">내 메모</h2>
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button>
                <PlusCircle className="w-4 h-4 mr-2" />
                새 메모
              </Button>
            </DialogTrigger>
            <DialogContent>
              <form onSubmit={handleCreateMemo}>
                <DialogHeader>
                  <DialogTitle>새 메모 작성</DialogTitle>
                  <DialogDescription>
                    메모의 제목과 내용을 입력하세요.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="create-title">제목</Label>
                    <Input
                      id="create-title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="메모 제목"
                      required
                      disabled={isLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="create-content">내용</Label>
                    <Textarea
                      id="create-content"
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="메모 내용"
                      rows={5}
                      required
                      disabled={isLoading}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isLoading}>
                    {isLoading ? "저장 중..." : "저장"}
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>

        {memos.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">
                아직 작성된 메모가 없습니다. 새 메모를 작성해보세요!
              </p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {memos.map((memo) => (
              <Card key={memo.id}>
                <CardHeader>
                  <CardTitle className="line-clamp-1">{memo.title}</CardTitle>
                  <CardDescription>
                    {new Date(memo.updatedAt).toLocaleString("ko-KR")}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground line-clamp-3 whitespace-pre-wrap">
                    {memo.content}
                  </p>
                </CardContent>
                <CardFooter className="flex justify-end gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => openEditDialog(memo)}
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteMemo(memo.id)}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        )}

        {/* 수정 다이얼로그 */}
        <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
          <DialogContent>
            <form onSubmit={handleUpdateMemo}>
              <DialogHeader>
                <DialogTitle>메모 수정</DialogTitle>
                <DialogDescription>
                  메모의 제목과 내용을 수정하세요.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}
                <div className="space-y-2">
                  <Label htmlFor="edit-title">제목</Label>
                  <Input
                    id="edit-title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="메모 제목"
                    required
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-content">내용</Label>
                  <Textarea
                    id="edit-content"
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="메모 내용"
                    rows={5}
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>
              <DialogFooter>
                <Button type="submit" disabled={isLoading}>
                  {isLoading ? "저장 중..." : "저장"}
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}

