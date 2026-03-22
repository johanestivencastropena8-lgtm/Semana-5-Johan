import React from 'react';

const CardRoot = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <div className={`compound-card ${className}`}>{children}</div>
);

const CardHeader = ({ children }: { children: React.ReactNode }) => <div className="card-header">{children}</div>;
const CardTitle = ({ children }: { children: React.ReactNode }) => <h3 className="card-title">{children}</h3>;
const CardBody = ({ children }: { children: React.ReactNode }) => <div className="card-body">{children}</div>;
const CardFooter = ({ children }: { children: React.ReactNode }) => <div className="card-footer">{children}</div>;

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Body: CardBody,
  Footer: CardFooter,
});