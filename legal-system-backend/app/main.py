from fastapi import FastAPI
from app.routes import users, documents, document_types, dashboard, chat
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
def root():
    return {"message": "Welcome to the Legal System API"}


app.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboard"])
app.include_router(chat.router, prefix="/chat", tags=["Chat"])
app.include_router(users.router, prefix="/users", tags=["Users"])
app.include_router(document_types.router,
                   prefix="/document-types", tags=["Document_Types"])
app.include_router(documents.router, prefix="/documents", tags=["Documents"])
